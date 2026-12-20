const TWO_PI = Math.PI * 2;

var images = [], imageIndex = 0;
var image, imageWidth = 768, imageHeight = 485;
var vertices = [], indices = [], fragments = [];
var container = document.getElementById('container');
var clickPosition = [imageWidth * 0.5, imageHeight * 0.5];

window.onload = function() {
    TweenMax.set(container, { perspective: 500 });

    // Local images
    var urls = [
        'img1.jpg',
        'img2.jpg',
        'img3.jpg',
        'img4.jpg'
    ];

    var loaded = 0;
    images[0] = image = new Image();
    image.onload = function() {
    if (++loaded === 1) {
        imagesLoaded();
        for (var i = 1; i < urls.length; i++) {
        images[i] = new Image();
        images[i].src = urls[i];
        }
    }
    };
    image.src = urls[0];
};

function imagesLoaded() {
    placeImage(false);
    triangulate();
    shatter();
}

function placeImage(transitionIn) {
    image = images[imageIndex];
    if (++imageIndex === images.length) imageIndex = 0;

    image.addEventListener('click', imageClickHandler);
    container.appendChild(image);

    if (transitionIn !== false) {
    TweenMax.fromTo(image, 0.75, { y: -1000 }, { y: 0, ease: Back.easeOut });
    }
}

function imageClickHandler(event) {
    var box = image.getBoundingClientRect();
    clickPosition[0] = event.clientX - box.left;
    clickPosition[1] = event.clientY - box.top;
    triangulate();
    shatter();
}

function triangulate() {
    vertices.length = 0;
    var rings = [
    { r: 50, c: 12 },
    { r: 150, c: 12 },
    { r: 300, c: 12 },
    { r: 1200, c: 12 }
    ];
    var centerX = clickPosition[0], centerY = clickPosition[1];
    vertices.push([centerX, centerY]);

    rings.forEach(function(ring) {
    var variance = ring.r * 0.25;
    for (var i = 0; i < ring.c; i++) {
        var x = Math.cos((i / ring.c) * TWO_PI) * ring.r + centerX + randomRange(-variance, variance);
        var y = Math.sin((i / ring.c) * TWO_PI) * ring.r + centerY + randomRange(-variance, variance);
        vertices.push([clamp(x, 0, imageWidth), clamp(y, 0, imageHeight)]);
    }
    });

    indices = Delaunay.triangulate(vertices);
}

function shatter() {
    var tl0 = new TimelineMax({ onComplete: shatterCompleteHandler });
    for (var i = 0; i < indices.length; i += 3) {
    var p0 = vertices[indices[i]];
    var p1 = vertices[indices[i + 1]];
    var p2 = vertices[indices[i + 2]];
    var fragment = new Fragment(p0, p1, p2);

    var dx = fragment.centroid[0] - clickPosition[0];
    var dy = fragment.centroid[1] - clickPosition[1];
    var d = Math.sqrt(dx * dx + dy * dy);
    var rx = 30 * sign(dy);
    var ry = 90 * -sign(dx);
    var delay = d * 0.003 * randomRange(0.9, 1.1);
    fragment.canvas.style.zIndex = Math.floor(d).toString();

    var tl1 = new TimelineMax();
    tl1.to(fragment.canvas, 1, { z: -500, rotationX: rx, rotationY: ry, ease: Cubic.easeIn });
    tl1.to(fragment.canvas, 0.4, { alpha: 0 }, 0.6);

    tl0.insert(tl1, delay);
    fragments.push(fragment);
    container.appendChild(fragment.canvas);
    }

    container.removeChild(image);
    image.removeEventListener('click', imageClickHandler);
}

function shatterCompleteHandler() {
    fragments.forEach(f => container.removeChild(f.canvas));
    fragments.length = 0;
    vertices.length = 0;
    indices.length = 0;
    placeImage();
}

function randomRange(min, max) { return min + (max - min) * Math.random(); }
function clamp(x, min, max) { return x < min ? min : (x > max ? max : x); }
function sign(x) { return x < 0 ? -1 : 1; }

// Fragment constructor
function Fragment(v0, v1, v2) {
    this.v0 = v0; this.v1 = v1; this.v2 = v2;
    this.computeBoundingBox();
    this.computeCentroid();
    this.createCanvas();
    this.clip();
}
Fragment.prototype.computeBoundingBox = function() {
    var xMin = Math.min(this.v0[0], this.v1[0], this.v2[0]),
        xMax = Math.max(this.v0[0], this.v1[0], this.v2[0]),
        yMin = Math.min(this.v0[1], this.v1[1], this.v2[1]),
        yMax = Math.max(this.v0[1], this.v1[1], this.v2[1]);
    this.box = { x: xMin, y: yMin, w: xMax - xMin, h: yMax - yMin };
};
Fragment.prototype.computeCentroid = function() {
    this.centroid = [
    (this.v0[0] + this.v1[0] + this.v2[0]) / 3,
    (this.v0[1] + this.v1[1] + this.v2[1]) / 3
    ];
};
Fragment.prototype.createCanvas = function() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = this.box.w;
    this.canvas.height = this.box.h;
    this.canvas.style.width = this.box.w + 'px';
    this.canvas.style.height = this.box.h + 'px';
    this.canvas.style.left = this.box.x + 'px';
    this.canvas.style.top = this.box.y + 'px';
    this.canvas.style.position = 'absolute';
    this.ctx = this.canvas.getContext('2d');
};
Fragment.prototype.clip = function() {
    this.ctx.translate(-this.box.x, -this.box.y);
    this.ctx.beginPath();
    this.ctx.moveTo(this.v0[0], this.v0[1]);
    this.ctx.lineTo(this.v1[0], this.v1[1]);
    this.ctx.lineTo(this.v2[0], this.v2[1]);
    this.ctx.closePath();
    this.ctx.clip();
    this.ctx.drawImage(image, 0, 0);
};

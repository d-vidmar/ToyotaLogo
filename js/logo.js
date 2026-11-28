const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

	ctx.beginPath();
	
	ctx.moveTo(222, 20);
	ctx.bezierCurveTo(123, 27, 101, 69, 197, 85);
	ctx.bezierCurveTo(197, 76, 204, 37, 222, 20);
	ctx.closePath();

	ctx.moveTo(279, 85);
	ctx.bezierCurveTo(374, 70, 353, 26, 253, 20);
	ctx.bezierCurveTo(272, 38, 277, 72, 279, 85);
	ctx.closePath();

	ctx.moveTo(214, 87);
	ctx.bezierCurveTo(222, 22, 254, 22, 262, 87);
	ctx.bezierCurveTo(257, 88, 219, 88, 214, 87);
	ctx.closePath();

	ctx.moveTo(213, 115);
	ctx.bezierCurveTo(217, 200, 259, 200, 263, 115);
	ctx.bezierCurveTo(252, 116, 222, 116, 213, 115);
	ctx.closePath();

	ctx.moveTo(227, 216);
	ctx.bezierCurveTo(204, 202, 194, 147, 195, 113);
	ctx.bezierCurveTo(146, 106, 111, 91, 106, 69);
	ctx.bezierCurveTo(54, 136, 122, 210, 227, 216);
	ctx.closePath();

	ctx.moveTo(370, 68);
	ctx.bezierCurveTo(419, 123, 373, 208, 248, 216);
	ctx.bezierCurveTo(272, 203, 283, 141, 281, 113);
	ctx.bezierCurveTo(307, 110, 365, 96, 370, 68);
	ctx.closePath();

	ctx.moveTo(238, 1);
	ctx.bezierCurveTo(0, 9, 3, 220, 236, 227);
	ctx.bezierCurveTo(500, 216, 450, 0, 238, 1);
	ctx.closePath();

	ctx.fillStyle = "gray";
	ctx.fill("evenodd");
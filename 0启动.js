(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"0启动_atlas_1", frames: [[0,0,512,512],[0,514,512,512],[0,1028,512,512],[514,0,512,512]]},
		{name:"0启动_atlas_2", frames: [[0,0,1920,1080],[0,1082,512,512],[514,1082,512,512],[1028,1082,512,512]]}
];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.app1 = function() {
	this.initialize(img.app1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2848,1600);


(lib.blue_h = function() {
	this.initialize(ss["0启动_atlas_2"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.yx1 = function() {
	this.initialize(ss["0启动_atlas_2"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.yx2 = function() {
	this.initialize(ss["0启动_atlas_2"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.yx3 = function() {
	this.initialize(ss["0启动_atlas_2"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.yx4 = function() {
	this.initialize(ss["0启动_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.yx5 = function() {
	this.initialize(ss["0启动_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.yx6 = function() {
	this.initialize(ss["0启动_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.yx7 = function() {
	this.initialize(ss["0启动_atlas_1"]);
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.元件8 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_1 = function() {
		playSound("小按钮按下");
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(1).call(this.frame_1).wait(3));

	// 图层_1
	this.instance = new lib.app1();
	this.instance.setTransform(0,0,0.2497,0.2497);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.2996,scaleY:0.2996,x:-71,y:-40},0).wait(1).to({scaleX:0.2497,scaleY:0.2497,x:0,y:0},0).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-71,-40,853.2,479.3);


(lib.元件7 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_1 = function() {
		playSound("小按钮按下");
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(1).call(this.frame_1).wait(3));

	// 图层_1
	this.instance = new lib.yx2();
	this.instance.setTransform(0,0,0.4549,0.4549);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.6118,scaleY:0.6118,x:-40,y:-40},0).wait(1).to({scaleX:0.4549,scaleY:0.4549,x:0,y:0},0).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-40,-40,313.2,313.2);


(lib.元件6 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_1 = function() {
		playSound("小按钮按下");
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(1).call(this.frame_1).wait(3));

	// 图层_1
	this.instance = new lib.yx3();
	this.instance.setTransform(0,0,0.4537,0.4537);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.6346,scaleY:0.6346,x:-46,y:-46},0).wait(1).to({scaleX:0.4537,scaleY:0.4537,x:0,y:0},0).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-46,-46,325,325);


(lib.元件5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_1 = function() {
		playSound("小按钮按下");
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(1).call(this.frame_1).wait(3));

	// 图层_1
	this.instance = new lib.yx4();
	this.instance.setTransform(0,0,0.4117,0.4117);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.5442,scaleY:0.5442,x:-34,y:-34},0).wait(1).to({scaleX:0.4117,scaleY:0.4117,x:0,y:0},0).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-34,-34,278.7,278.7);


(lib.元件4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_1 = function() {
		playSound("小按钮按下");
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(1).call(this.frame_1).wait(3));

	// 图层_1
	this.instance = new lib.yx7();
	this.instance.setTransform(0,0,0.4549,0.4549);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.6359,scaleY:0.6359,x:-46,y:-46},0).wait(1).to({scaleX:0.4549,scaleY:0.4549,x:0,y:0},0).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-46,-46,325.6,325.6);


(lib.元件3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_1 = function() {
		playSound("小按钮按下");
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(1).call(this.frame_1).wait(3));

	// 图层_1
	this.instance = new lib.yx6();
	this.instance.setTransform(0,0,0.4549,0.4549);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.6478,scaleY:0.6478,x:-49,y:-49},0).wait(1).to({scaleX:0.4549,scaleY:0.4549,x:0,y:0},0).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-49,-49,331.7,331.7);


(lib.元件2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_1 = function() {
		playSound("小按钮按下");
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(1).call(this.frame_1).wait(3));

	// 图层_1
	this.instance = new lib.yx5();
	this.instance.setTransform(0,0,0.4549,0.4549);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.5875,scaleY:0.5875,x:-34,y:-34},0).wait(1).to({scaleX:0.4549,scaleY:0.4549,x:0,y:0},0).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-34,-34,300.8,300.8);


(lib.元件1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_1 = function() {
		playSound("小按钮按下");
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(1).call(this.frame_1).wait(3));

	// 图层_1
	this.instance = new lib.yx1();
	this.instance.setTransform(0,0,0.4549,0.4549);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.6118,scaleY:0.6118,x:-40,y:-40},0).wait(1).to({scaleX:0.4549,scaleY:0.4549,x:0,y:0},0).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-40,-40,313.2,313.2);


// stage content:
(lib._0启动 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0];
	// timeline functions:
	this.frame_0 = function() {
		/* 单击以转到 Web 页
		单击指定的元件实例会在新浏览器窗口中加载 URL。
		
		说明:
		1. 用所需 URL 地址替换 http://www.adobe.com。
		   保留引号 ("")。
		*/
		// 先清空该按钮上所有旧的点击事件
		this.button_1.removeAllEventListeners("click");
		// 再绑定当前场景的新功能
		this.button_1.addEventListener("click", fl_ClickToGoToWebPage);
		
		function fl_ClickToGoToWebPage() {
			window.open("https://ys.mihoyo.com/", "_self");
		}
		
		/* 单击以转到 Web 页
		单击指定的元件实例会在新浏览器窗口中加载 URL。
		
		说明:
		1. 用所需 URL 地址替换 http://www.adobe.com。
		   保留引号 ("")。
		*/
		// 先清空该按钮上所有旧的点击事件
		this.button_2.removeAllEventListeners("click");
		// 再绑定当前场景的新功能
		this.button_2.addEventListener("click", fl_ClickToGoToWebPage_2);
		
		function fl_ClickToGoToWebPage_2() {
			window.open("https://endfield.hypergryph.com/", "_self");
		}
		
		/* 单击以转到 Web 页
		单击指定的元件实例会在新浏览器窗口中加载 URL。
		
		说明:
		1. 用所需 URL 地址替换 http://www.adobe.com。
		   保留引号 ("")。
		*/
		// 先清空该按钮上所有旧的点击事件
		this.button_3.removeAllEventListeners("click");
		// 再绑定当前场景的新功能
		this.button_3.addEventListener("click", fl_ClickToGoToWebPage_3);
		
		function fl_ClickToGoToWebPage_3() {
			window.open("https://mc.kurogames.com/", "_self");
		}
		
		/* 单击以转到 Web 页
		单击指定的元件实例会在新浏览器窗口中加载 URL。
		
		说明:
		1. 用所需 URL 地址替换 http://www.adobe.com。
		   保留引号 ("")。
		*/
		// 先清空该按钮上所有旧的点击事件
		this.button_4.removeAllEventListeners("click");
		// 再绑定当前场景的新功能
		this.button_4.addEventListener("click", fl_ClickToGoToWebPage_4);
		
		function fl_ClickToGoToWebPage_4() {
			window.open("https://yh.wanmei.com/", "_self");
		}
		
		/* 单击以转到 Web 页
		单击指定的元件实例会在新浏览器窗口中加载 URL。
		
		说明:
		1. 用所需 URL 地址替换 http://www.adobe.com。
		   保留引号 ("")。
		*/
		// 先清空该按钮上所有旧的点击事件
		this.button_5.removeAllEventListeners("click");
		// 再绑定当前场景的新功能
		this.button_5.addEventListener("click", fl_ClickToGoToWebPage_5);
		
		function fl_ClickToGoToWebPage_5() {
			window.open("https://ak.hypergryph.com/", "_self");
		}
		
		/* 单击以转到 Web 页
		单击指定的元件实例会在新浏览器窗口中加载 URL。
		
		说明:
		1. 用所需 URL 地址替换 http://www.adobe.com。
		   保留引号 ("")。
		*/
		// 先清空该按钮上所有旧的点击事件
		this.button_6.removeAllEventListeners("click");
		// 再绑定当前场景的新功能
		this.button_6.addEventListener("click", fl_ClickToGoToWebPage_6);
		
		function fl_ClickToGoToWebPage_6() {
			window.open("https://zzz.mihoyo.com/", "_self");
		}
		
		/* 单击以转到 Web 页
		单击指定的元件实例会在新浏览器窗口中加载 URL。
		
		说明:
		1. 用所需 URL 地址替换 http://www.adobe.com。
		   保留引号 ("")。
		*/
		// 先清空该按钮上所有旧的点击事件
		this.button_7.removeAllEventListeners("click");
		// 再绑定当前场景的新功能
		this.button_7.addEventListener("click", fl_ClickToGoToWebPage_7);
		
		function fl_ClickToGoToWebPage_7() {
			window.open("https://sr.mihoyo.com/", "_self");
		}
		
		/* 单击以转到 Web 页
		单击指定的元件实例会在新浏览器窗口中加载 URL。
		
		说明:
		1. 用所需 URL 地址替换 http://www.adobe.com。
		   保留引号 ("")。
		*/
		// 先清空该按钮上所有旧的点击事件
		this.button_8.removeAllEventListeners("click");
		// 再绑定当前场景的新功能
		this.button_8.addEventListener("click", fl_ClickToGoToWebPage_8);
		
		function fl_ClickToGoToWebPage_8() {
			window.open("0首次入场动画.html", "_self");
		}
		playSound("花间梦旧事ADreamAmongFlowersHOYOMiX");
		
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(3300));

	// yx__7__png
	this.button_4 = new lib.元件4();
	this.button_4.name = "button_4";
	this.button_4.setTransform(1622.5,251.5,1,1,0,0,0,116.5,116.5);
	new cjs.ButtonHelper(this.button_4, 0, 1, 2, false, new lib.元件4(), 3);

	this.timeline.addTween(cjs.Tween.get(this.button_4).wait(3300));

	// yx__6__png
	this.button_3 = new lib.元件3();
	this.button_3.name = "button_3";
	this.button_3.setTransform(1196.5,251.5,1,1,0,0,0,116.5,116.5);
	new cjs.ButtonHelper(this.button_3, 0, 1, 2, false, new lib.元件3(), 3);

	this.timeline.addTween(cjs.Tween.get(this.button_3).wait(3300));

	// yx__5__png
	this.button_2 = new lib.元件2();
	this.button_2.name = "button_2";
	this.button_2.setTransform(767.5,251.5,1,1,0,0,0,116.5,116.5);
	new cjs.ButtonHelper(this.button_2, 0, 1, 2, false, new lib.元件2(), 3);

	this.timeline.addTween(cjs.Tween.get(this.button_2).wait(3300));

	// yx__4__png
	this.button_5 = new lib.元件5();
	this.button_5.name = "button_5";
	this.button_5.setTransform(527.4,529.4,1,1,0,0,0,105.4,105.4);
	new cjs.ButtonHelper(this.button_5, 0, 1, 2, false, new lib.元件5(), 3);

	this.timeline.addTween(cjs.Tween.get(this.button_5).wait(3300));

	// yx__3__png
	this.button_6 = new lib.元件6();
	this.button_6.name = "button_6";
	this.button_6.setTransform(963.2,540.2,1,1,0,0,0,116.2,116.2);
	new cjs.ButtonHelper(this.button_6, 0, 1, 2, false, new lib.元件6(), 3);

	this.timeline.addTween(cjs.Tween.get(this.button_6).wait(3300));

	// yx__2__png
	this.button_7 = new lib.元件7();
	this.button_7.name = "button_7";
	this.button_7.setTransform(1429.5,536.5,1,1,0,0,0,116.5,116.5);
	new cjs.ButtonHelper(this.button_7, 0, 1, 2, false, new lib.元件7(), 3);

	this.timeline.addTween(cjs.Tween.get(this.button_7).wait(3300));

	// yx__1__png
	this.button_1 = new lib.元件1();
	this.button_1.name = "button_1";
	this.button_1.setTransform(305.5,251.5,1,1,0,0,0,116.5,116.5);
	new cjs.ButtonHelper(this.button_1, 0, 1, 2, false, new lib.元件1(), 3);

	this.timeline.addTween(cjs.Tween.get(this.button_1).wait(3300));

	// 图层_1
	this.button_8 = new lib.元件8();
	this.button_8.name = "button_8";
	this.button_8.setTransform(1036.6,852.8,1,1,0,0,0,355.6,199.8);
	new cjs.ButtonHelper(this.button_8, 0, 1, 2, false, new lib.元件8(), 3);

	this.timeline.addTween(cjs.Tween.get(this.button_8).wait(3300));

	// 图层_2
	this.instance = new lib.blue_h();
	this.instance.setTransform(0,1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(3300));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(960,541,960,551.3);
// library properties:
lib.properties = {
	id: '250F6495B345E54EA0193EE4F2CCD336',
	width: 1920,
	height: 1080,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/app1.png?1783185894632", id:"app1"},
		{src:"images/0启动_atlas_1.png?1783185894612", id:"0启动_atlas_1"},
		{src:"images/0启动_atlas_2.png?1783185894612", id:"0启动_atlas_2"},
		{src:"sounds/小按钮按下_.mp3?1783185894632", id:"小按钮按下"},
		{src:"sounds/花间梦旧事ADreamAmongFlowersHOYOMiX.mp3?1783185894632", id:"花间梦旧事ADreamAmongFlowersHOYOMiX"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['250F6495B345E54EA0193EE4F2CCD336'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;
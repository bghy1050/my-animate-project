(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"2游戏简介_atlas_1", frames: [[0,0,1535,1535]]}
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



(lib.游戏简介 = function() {
	this.initialize(img.游戏简介);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2730,1535);


(lib.关闭按钮 = function() {
	this.initialize(ss["2游戏简介_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.补间2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// 图层_1
	this.text = new cjs.Text("《纸魂秘录》是一款融合了非遗文化传承与互动解谜的网游与网剧联动型\n剧本杀游戏，玩家将分别扮演民俗学研究生陆远和自由插画师叶小禾，与\n宣纸传承人后代林墨、纪录片导演苏晓一同踏入百年宣纸作坊“云章阁”所\n在的徽派聚落“云章坊”。游戏的核心机制是引导玩家亲身参与宣纸制作的\n完整流程——从青檀皮与沙田稻草的采集、浸泡发酵、松木火蒸煮、手工\n捣料，到捞纸成型、晒纸干燥、剪纸装饰及成品检验——每个步骤都设计\n成剧情分支与解谜关卡，玩家的选择将影响角色关系、道具获取以及四种\n不同的结局走向。游戏场景包含云章阁主楼、青檀林小屋、捞纸水榭、晒\n纸焙房等21座功能各异的徽派建筑，并以2.5D平面插画风格呈现，穿插大\n量可交互的NPC（如老匠人、学徒、神秘老人）及行驶的传统车辆、动态\n的自然元素（山石、树木）。同时，游戏配备了独立的开始菜单音乐、15\n秒开场视频以及多版预告片分镜脚本，整体通过“纸魂永续”的主题，在解\n密与劳作的沉浸式体验中传递非遗技艺背后的匠心精神与守护秘密。", "57px 'Times New Roman'");
	this.text.lineHeight = 59;
	this.text.lineWidth = 1856;
	this.text.parent = this;
	this.text.setTransform(-927.8,-416.25);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-929.8,-418.2,1859.6,848.9);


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
	this.frame_0 = function() {
		playSound("小按钮按下");
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(4));

	// 图层_1
	this.instance = new lib.关闭按钮();
	this.instance.setTransform(0,0,0.1902,0.1902);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.2343,scaleY:0.2343,x:-34,y:-34},0).wait(1).to({scaleX:0.1502,scaleY:0.1502,x:31,y:31},0).wait(2));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-34,-34,359.7,359.7);


// stage content:
(lib._2游戏简介 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0,89];
	// timeline functions:
	this.frame_0 = function() {
		/* 单击以转到 Web 页
		单击指定的元件实例会在新浏览器窗口中加载 URL。
		
		说明:
		1. 用所需 URL 地址替换 http://www.adobe.com。
		   保留引号 ("")。
		*/
		
		this.button_1.addEventListener("click", fl_ClickToGoToWebPage);
		
		function fl_ClickToGoToWebPage() {
			window.open("3首次进入a.html", "_self");
		}
		playSound("生命流塞壬唱片MSR_BaoUner");
	}
	this.frame_89 = function() {
		/* 在此帧处停止
		时间轴将在插入此代码的帧处停止/暂停。
		也可用于停止/暂停影片剪辑的时间轴。
		*/
		
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(89).call(this.frame_89).wait(5791));

	// 图层_4
	this.button_1 = new lib.元件1();
	this.button_1.name = "button_1";
	this.button_1.setTransform(1749,118,1,1,0,0,0,146,146);
	new cjs.ButtonHelper(this.button_1, 0, 1, 2, false, new lib.元件1(), 3);

	this.timeline.addTween(cjs.Tween.get(this.button_1).wait(5880));

	// 图层_3
	this.instance = new lib.补间2("synched",0);
	this.instance.setTransform(962.4,643.2);
	this.instance.alpha = 0.3008;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:965.2,alpha:1},24).to({startPosition:0},29).to({alpha:0.8086},36).wait(5791));

	// 图层_2
	this.text = new cjs.Text("游戏简介", "96px 'Times New Roman'");
	this.text.lineHeight = 98;
	this.text.parent = this;
	this.text.setTransform(1302.35,91.85,0.779,0.779);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(5880));

	// 图层_1
	this.instance_1 = new lib.游戏简介();
	this.instance_1.setTransform(0,0,0.7033,0.7033);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(5880));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(960,478,968.7,601.5999999999999);
// library properties:
lib.properties = {
	id: 'C23DF181FE3BBD4F92CEE9CE330BD8C1',
	width: 1920,
	height: 1080,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/游戏简介_.png", id:"游戏简介"},
		{src:"images/2游戏简介_atlas_1.png", id:"2游戏简介_atlas_1"},
		{src:"sounds/小按钮按下_.mp3", id:"小按钮按下"},
		{src:"sounds/生命流塞壬唱片MSR_BaoUner.mp3", id:"生命流塞壬唱片MSR_BaoUner"}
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
an.compositions['C23DF181FE3BBD4F92CEE9CE330BD8C1'] = {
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
gdjs.Win_32sceneCode = {};
gdjs.Win_32sceneCode.localVariables = [];
gdjs.Win_32sceneCode.idToCallbackMap = new Map();
gdjs.Win_32sceneCode.GDPlay_9595again_9595buttonObjects1= [];
gdjs.Win_32sceneCode.GDPlay_9595again_9595buttonObjects2= [];
gdjs.Win_32sceneCode.GDwinObjects1= [];
gdjs.Win_32sceneCode.GDwinObjects2= [];
gdjs.Win_32sceneCode.GDTrophyObjects1= [];
gdjs.Win_32sceneCode.GDTrophyObjects2= [];


gdjs.Win_32sceneCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Play_again_button"), gdjs.Win_32sceneCode.GDPlay_9595again_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Win_32sceneCode.GDPlay_9595again_9595buttonObjects1.length;i<l;++i) {
    if ( gdjs.Win_32sceneCode.GDPlay_9595again_9595buttonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Win_32sceneCode.GDPlay_9595again_9595buttonObjects1[k] = gdjs.Win_32sceneCode.GDPlay_9595again_9595buttonObjects1[i];
        ++k;
    }
}
gdjs.Win_32sceneCode.GDPlay_9595again_9595buttonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Normal_Scene", false);
}
}

}


};

gdjs.Win_32sceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Win_32sceneCode.GDPlay_9595again_9595buttonObjects1.length = 0;
gdjs.Win_32sceneCode.GDPlay_9595again_9595buttonObjects2.length = 0;
gdjs.Win_32sceneCode.GDwinObjects1.length = 0;
gdjs.Win_32sceneCode.GDwinObjects2.length = 0;
gdjs.Win_32sceneCode.GDTrophyObjects1.length = 0;
gdjs.Win_32sceneCode.GDTrophyObjects2.length = 0;

gdjs.Win_32sceneCode.eventsList0(runtimeScene);
gdjs.Win_32sceneCode.GDPlay_9595again_9595buttonObjects1.length = 0;
gdjs.Win_32sceneCode.GDPlay_9595again_9595buttonObjects2.length = 0;
gdjs.Win_32sceneCode.GDwinObjects1.length = 0;
gdjs.Win_32sceneCode.GDwinObjects2.length = 0;
gdjs.Win_32sceneCode.GDTrophyObjects1.length = 0;
gdjs.Win_32sceneCode.GDTrophyObjects2.length = 0;


return;

}

gdjs['Win_32sceneCode'] = gdjs.Win_32sceneCode;

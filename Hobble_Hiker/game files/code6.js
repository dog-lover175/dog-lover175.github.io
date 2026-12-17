gdjs.Death_95sceneCode = {};
gdjs.Death_95sceneCode.localVariables = [];
gdjs.Death_95sceneCode.idToCallbackMap = new Map();
gdjs.Death_95sceneCode.GDDeath_9595textObjects1= [];
gdjs.Death_95sceneCode.GDDeath_9595textObjects2= [];
gdjs.Death_95sceneCode.GDRIP_9595TextObjects1= [];
gdjs.Death_95sceneCode.GDRIP_9595TextObjects2= [];
gdjs.Death_95sceneCode.GDPlay_9595again_9595buttonObjects1= [];
gdjs.Death_95sceneCode.GDPlay_9595again_9595buttonObjects2= [];
gdjs.Death_95sceneCode.GDExplain_9595textObjects1= [];
gdjs.Death_95sceneCode.GDExplain_9595textObjects2= [];


gdjs.Death_95sceneCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Play_again_button"), gdjs.Death_95sceneCode.GDPlay_9595again_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Death_95sceneCode.GDPlay_9595again_9595buttonObjects1.length;i<l;++i) {
    if ( gdjs.Death_95sceneCode.GDPlay_9595again_9595buttonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Death_95sceneCode.GDPlay_9595again_9595buttonObjects1[k] = gdjs.Death_95sceneCode.GDPlay_9595again_9595buttonObjects1[i];
        ++k;
    }
}
gdjs.Death_95sceneCode.GDPlay_9595again_9595buttonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Normal_Scene", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Death_95sceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Death_95sceneCode.GDDeath_9595textObjects1.length = 0;
gdjs.Death_95sceneCode.GDDeath_9595textObjects2.length = 0;
gdjs.Death_95sceneCode.GDRIP_9595TextObjects1.length = 0;
gdjs.Death_95sceneCode.GDRIP_9595TextObjects2.length = 0;
gdjs.Death_95sceneCode.GDPlay_9595again_9595buttonObjects1.length = 0;
gdjs.Death_95sceneCode.GDPlay_9595again_9595buttonObjects2.length = 0;
gdjs.Death_95sceneCode.GDExplain_9595textObjects1.length = 0;
gdjs.Death_95sceneCode.GDExplain_9595textObjects2.length = 0;

gdjs.Death_95sceneCode.eventsList0(runtimeScene);
gdjs.Death_95sceneCode.GDDeath_9595textObjects1.length = 0;
gdjs.Death_95sceneCode.GDDeath_9595textObjects2.length = 0;
gdjs.Death_95sceneCode.GDRIP_9595TextObjects1.length = 0;
gdjs.Death_95sceneCode.GDRIP_9595TextObjects2.length = 0;
gdjs.Death_95sceneCode.GDPlay_9595again_9595buttonObjects1.length = 0;
gdjs.Death_95sceneCode.GDPlay_9595again_9595buttonObjects2.length = 0;
gdjs.Death_95sceneCode.GDExplain_9595textObjects1.length = 0;
gdjs.Death_95sceneCode.GDExplain_9595textObjects2.length = 0;


return;

}

gdjs['Death_95sceneCode'] = gdjs.Death_95sceneCode;

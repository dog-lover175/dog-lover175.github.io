gdjs.QuailEgg_95Scene_95winCode = {};
gdjs.QuailEgg_95Scene_95winCode.localVariables = [];
gdjs.QuailEgg_95Scene_95winCode.idToCallbackMap = new Map();
gdjs.QuailEgg_95Scene_95winCode.GDQuail_9595Egg_9595Win_9595textObjects1= [];
gdjs.QuailEgg_95Scene_95winCode.GDQuail_9595Egg_9595Win_9595textObjects2= [];
gdjs.QuailEgg_95Scene_95winCode.GDContinue_9595buttonObjects1= [];
gdjs.QuailEgg_95Scene_95winCode.GDContinue_9595buttonObjects2= [];


gdjs.QuailEgg_95Scene_95winCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Continue_button"), gdjs.QuailEgg_95Scene_95winCode.GDContinue_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.QuailEgg_95Scene_95winCode.GDContinue_9595buttonObjects1.length;i<l;++i) {
    if ( gdjs.QuailEgg_95Scene_95winCode.GDContinue_9595buttonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.QuailEgg_95Scene_95winCode.GDContinue_9595buttonObjects1[k] = gdjs.QuailEgg_95Scene_95winCode.GDContinue_9595buttonObjects1[i];
        ++k;
    }
}
gdjs.QuailEgg_95Scene_95winCode.GDContinue_9595buttonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Normal_scene2", false);
}
}

}


};

gdjs.QuailEgg_95Scene_95winCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.QuailEgg_95Scene_95winCode.GDQuail_9595Egg_9595Win_9595textObjects1.length = 0;
gdjs.QuailEgg_95Scene_95winCode.GDQuail_9595Egg_9595Win_9595textObjects2.length = 0;
gdjs.QuailEgg_95Scene_95winCode.GDContinue_9595buttonObjects1.length = 0;
gdjs.QuailEgg_95Scene_95winCode.GDContinue_9595buttonObjects2.length = 0;

gdjs.QuailEgg_95Scene_95winCode.eventsList0(runtimeScene);
gdjs.QuailEgg_95Scene_95winCode.GDQuail_9595Egg_9595Win_9595textObjects1.length = 0;
gdjs.QuailEgg_95Scene_95winCode.GDQuail_9595Egg_9595Win_9595textObjects2.length = 0;
gdjs.QuailEgg_95Scene_95winCode.GDContinue_9595buttonObjects1.length = 0;
gdjs.QuailEgg_95Scene_95winCode.GDContinue_9595buttonObjects2.length = 0;


return;

}

gdjs['QuailEgg_95Scene_95winCode'] = gdjs.QuailEgg_95Scene_95winCode;

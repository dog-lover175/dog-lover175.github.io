gdjs.Second_95choice_95sceneCode = {};
gdjs.Second_95choice_95sceneCode.localVariables = [];
gdjs.Second_95choice_95sceneCode.idToCallbackMap = new Map();
gdjs.Second_95choice_95sceneCode.GDSecond_9595choice_9595textObjects1= [];
gdjs.Second_95choice_95sceneCode.GDSecond_9595choice_9595textObjects2= [];
gdjs.Second_95choice_95sceneCode.GDintro_9595txtObjects1= [];
gdjs.Second_95choice_95sceneCode.GDintro_9595txtObjects2= [];
gdjs.Second_95choice_95sceneCode.GDOption1_9595textObjects1= [];
gdjs.Second_95choice_95sceneCode.GDOption1_9595textObjects2= [];
gdjs.Second_95choice_95sceneCode.GDOr_9595textObjects1= [];
gdjs.Second_95choice_95sceneCode.GDOr_9595textObjects2= [];
gdjs.Second_95choice_95sceneCode.GDOption2_9595textObjects1= [];
gdjs.Second_95choice_95sceneCode.GDOption2_9595textObjects2= [];
gdjs.Second_95choice_95sceneCode.GDOption2Objects1= [];
gdjs.Second_95choice_95sceneCode.GDOption2Objects2= [];
gdjs.Second_95choice_95sceneCode.GDOption1Objects1= [];
gdjs.Second_95choice_95sceneCode.GDOption1Objects2= [];


gdjs.Second_95choice_95sceneCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Option1"), gdjs.Second_95choice_95sceneCode.GDOption1Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Second_95choice_95sceneCode.GDOption1Objects1.length;i<l;++i) {
    if ( gdjs.Second_95choice_95sceneCode.GDOption1Objects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Second_95choice_95sceneCode.GDOption1Objects1[k] = gdjs.Second_95choice_95sceneCode.GDOption1Objects1[i];
        ++k;
    }
}
gdjs.Second_95choice_95sceneCode.GDOption1Objects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Normal_scene3", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Option2"), gdjs.Second_95choice_95sceneCode.GDOption2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Second_95choice_95sceneCode.GDOption2Objects1.length;i<l;++i) {
    if ( gdjs.Second_95choice_95sceneCode.GDOption2Objects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Second_95choice_95sceneCode.GDOption2Objects1[k] = gdjs.Second_95choice_95sceneCode.GDOption2Objects1[i];
        ++k;
    }
}
gdjs.Second_95choice_95sceneCode.GDOption2Objects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Option2_scene", false);
}
}

}


};

gdjs.Second_95choice_95sceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Second_95choice_95sceneCode.GDSecond_9595choice_9595textObjects1.length = 0;
gdjs.Second_95choice_95sceneCode.GDSecond_9595choice_9595textObjects2.length = 0;
gdjs.Second_95choice_95sceneCode.GDintro_9595txtObjects1.length = 0;
gdjs.Second_95choice_95sceneCode.GDintro_9595txtObjects2.length = 0;
gdjs.Second_95choice_95sceneCode.GDOption1_9595textObjects1.length = 0;
gdjs.Second_95choice_95sceneCode.GDOption1_9595textObjects2.length = 0;
gdjs.Second_95choice_95sceneCode.GDOr_9595textObjects1.length = 0;
gdjs.Second_95choice_95sceneCode.GDOr_9595textObjects2.length = 0;
gdjs.Second_95choice_95sceneCode.GDOption2_9595textObjects1.length = 0;
gdjs.Second_95choice_95sceneCode.GDOption2_9595textObjects2.length = 0;
gdjs.Second_95choice_95sceneCode.GDOption2Objects1.length = 0;
gdjs.Second_95choice_95sceneCode.GDOption2Objects2.length = 0;
gdjs.Second_95choice_95sceneCode.GDOption1Objects1.length = 0;
gdjs.Second_95choice_95sceneCode.GDOption1Objects2.length = 0;

gdjs.Second_95choice_95sceneCode.eventsList0(runtimeScene);
gdjs.Second_95choice_95sceneCode.GDSecond_9595choice_9595textObjects1.length = 0;
gdjs.Second_95choice_95sceneCode.GDSecond_9595choice_9595textObjects2.length = 0;
gdjs.Second_95choice_95sceneCode.GDintro_9595txtObjects1.length = 0;
gdjs.Second_95choice_95sceneCode.GDintro_9595txtObjects2.length = 0;
gdjs.Second_95choice_95sceneCode.GDOption1_9595textObjects1.length = 0;
gdjs.Second_95choice_95sceneCode.GDOption1_9595textObjects2.length = 0;
gdjs.Second_95choice_95sceneCode.GDOr_9595textObjects1.length = 0;
gdjs.Second_95choice_95sceneCode.GDOr_9595textObjects2.length = 0;
gdjs.Second_95choice_95sceneCode.GDOption2_9595textObjects1.length = 0;
gdjs.Second_95choice_95sceneCode.GDOption2_9595textObjects2.length = 0;
gdjs.Second_95choice_95sceneCode.GDOption2Objects1.length = 0;
gdjs.Second_95choice_95sceneCode.GDOption2Objects2.length = 0;
gdjs.Second_95choice_95sceneCode.GDOption1Objects1.length = 0;
gdjs.Second_95choice_95sceneCode.GDOption1Objects2.length = 0;


return;

}

gdjs['Second_95choice_95sceneCode'] = gdjs.Second_95choice_95sceneCode;

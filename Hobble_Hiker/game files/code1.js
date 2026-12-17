gdjs.Start_95SceneCode = {};
gdjs.Start_95SceneCode.localVariables = [];
gdjs.Start_95SceneCode.idToCallbackMap = new Map();
gdjs.Start_95SceneCode.GDWelcome_9595textObjects1= [];
gdjs.Start_95SceneCode.GDWelcome_9595textObjects2= [];
gdjs.Start_95SceneCode.GDHH_9595TextObjects1= [];
gdjs.Start_95SceneCode.GDHH_9595TextObjects2= [];
gdjs.Start_95SceneCode.GDInstuctions_9595textObjects1= [];
gdjs.Start_95SceneCode.GDInstuctions_9595textObjects2= [];
gdjs.Start_95SceneCode.GDRightClick_9595textObjects1= [];
gdjs.Start_95SceneCode.GDRightClick_9595textObjects2= [];
gdjs.Start_95SceneCode.GDGreenButtonObjects1= [];
gdjs.Start_95SceneCode.GDGreenButtonObjects2= [];


gdjs.Start_95SceneCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("GreenButton"), gdjs.Start_95SceneCode.GDGreenButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Start_95SceneCode.GDGreenButtonObjects1.length;i<l;++i) {
    if ( gdjs.Start_95SceneCode.GDGreenButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Start_95SceneCode.GDGreenButtonObjects1[k] = gdjs.Start_95SceneCode.GDGreenButtonObjects1[i];
        ++k;
    }
}
gdjs.Start_95SceneCode.GDGreenButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Controls_Scene", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Start_95SceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Start_95SceneCode.GDWelcome_9595textObjects1.length = 0;
gdjs.Start_95SceneCode.GDWelcome_9595textObjects2.length = 0;
gdjs.Start_95SceneCode.GDHH_9595TextObjects1.length = 0;
gdjs.Start_95SceneCode.GDHH_9595TextObjects2.length = 0;
gdjs.Start_95SceneCode.GDInstuctions_9595textObjects1.length = 0;
gdjs.Start_95SceneCode.GDInstuctions_9595textObjects2.length = 0;
gdjs.Start_95SceneCode.GDRightClick_9595textObjects1.length = 0;
gdjs.Start_95SceneCode.GDRightClick_9595textObjects2.length = 0;
gdjs.Start_95SceneCode.GDGreenButtonObjects1.length = 0;
gdjs.Start_95SceneCode.GDGreenButtonObjects2.length = 0;

gdjs.Start_95SceneCode.eventsList0(runtimeScene);
gdjs.Start_95SceneCode.GDWelcome_9595textObjects1.length = 0;
gdjs.Start_95SceneCode.GDWelcome_9595textObjects2.length = 0;
gdjs.Start_95SceneCode.GDHH_9595TextObjects1.length = 0;
gdjs.Start_95SceneCode.GDHH_9595TextObjects2.length = 0;
gdjs.Start_95SceneCode.GDInstuctions_9595textObjects1.length = 0;
gdjs.Start_95SceneCode.GDInstuctions_9595textObjects2.length = 0;
gdjs.Start_95SceneCode.GDRightClick_9595textObjects1.length = 0;
gdjs.Start_95SceneCode.GDRightClick_9595textObjects2.length = 0;
gdjs.Start_95SceneCode.GDGreenButtonObjects1.length = 0;
gdjs.Start_95SceneCode.GDGreenButtonObjects2.length = 0;


return;

}

gdjs['Start_95SceneCode'] = gdjs.Start_95SceneCode;

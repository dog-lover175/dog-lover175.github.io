gdjs.Controls_95SceneCode = {};
gdjs.Controls_95SceneCode.localVariables = [];
gdjs.Controls_95SceneCode.idToCallbackMap = new Map();
gdjs.Controls_95SceneCode.GDHeading_9595textObjects1= [];
gdjs.Controls_95SceneCode.GDHeading_9595textObjects2= [];
gdjs.Controls_95SceneCode.GDControls_9595textObjects1= [];
gdjs.Controls_95SceneCode.GDControls_9595textObjects2= [];
gdjs.Controls_95SceneCode.GDBackgroundObjects1= [];
gdjs.Controls_95SceneCode.GDBackgroundObjects2= [];
gdjs.Controls_95SceneCode.GDStart_9595buttonObjects1= [];
gdjs.Controls_95SceneCode.GDStart_9595buttonObjects2= [];


gdjs.Controls_95SceneCode.mapOfGDgdjs_9546Controls_959595SceneCode_9546GDStart_95959595buttonObjects1Objects = Hashtable.newFrom({"Start_button": gdjs.Controls_95SceneCode.GDStart_9595buttonObjects1});
gdjs.Controls_95SceneCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Start_button"), gdjs.Controls_95SceneCode.GDStart_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Controls_95SceneCode.mapOfGDgdjs_9546Controls_959595SceneCode_9546GDStart_95959595buttonObjects1Objects, runtimeScene, true, false, true);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Normal_Scene", false);
}
}

}


};

gdjs.Controls_95SceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Controls_95SceneCode.GDHeading_9595textObjects1.length = 0;
gdjs.Controls_95SceneCode.GDHeading_9595textObjects2.length = 0;
gdjs.Controls_95SceneCode.GDControls_9595textObjects1.length = 0;
gdjs.Controls_95SceneCode.GDControls_9595textObjects2.length = 0;
gdjs.Controls_95SceneCode.GDBackgroundObjects1.length = 0;
gdjs.Controls_95SceneCode.GDBackgroundObjects2.length = 0;
gdjs.Controls_95SceneCode.GDStart_9595buttonObjects1.length = 0;
gdjs.Controls_95SceneCode.GDStart_9595buttonObjects2.length = 0;

gdjs.Controls_95SceneCode.eventsList0(runtimeScene);
gdjs.Controls_95SceneCode.GDHeading_9595textObjects1.length = 0;
gdjs.Controls_95SceneCode.GDHeading_9595textObjects2.length = 0;
gdjs.Controls_95SceneCode.GDControls_9595textObjects1.length = 0;
gdjs.Controls_95SceneCode.GDControls_9595textObjects2.length = 0;
gdjs.Controls_95SceneCode.GDBackgroundObjects1.length = 0;
gdjs.Controls_95SceneCode.GDBackgroundObjects2.length = 0;
gdjs.Controls_95SceneCode.GDStart_9595buttonObjects1.length = 0;
gdjs.Controls_95SceneCode.GDStart_9595buttonObjects2.length = 0;


return;

}

gdjs['Controls_95SceneCode'] = gdjs.Controls_95SceneCode;

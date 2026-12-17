gdjs.Berry_95sceneCode = {};
gdjs.Berry_95sceneCode.localVariables = [];
gdjs.Berry_95sceneCode.idToCallbackMap = new Map();
gdjs.Berry_95sceneCode.GDBerry_9595bushObjects1= [];
gdjs.Berry_95sceneCode.GDBerry_9595bushObjects2= [];
gdjs.Berry_95sceneCode.GDNewSpriteObjects1= [];
gdjs.Berry_95sceneCode.GDNewSpriteObjects2= [];
gdjs.Berry_95sceneCode.GDTravelerObjects1= [];
gdjs.Berry_95sceneCode.GDTravelerObjects2= [];
gdjs.Berry_95sceneCode.GDInstruct_9595textObjects1= [];
gdjs.Berry_95sceneCode.GDInstruct_9595textObjects2= [];


gdjs.Berry_95sceneCode.mapOfGDgdjs_9546Berry_959595sceneCode_9546GDBerry_95959595bushObjects1Objects = Hashtable.newFrom({"Berry_bush": gdjs.Berry_95sceneCode.GDBerry_9595bushObjects1});
gdjs.Berry_95sceneCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Berry_bush"), gdjs.Berry_95sceneCode.GDBerry_9595bushObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.Berry_95sceneCode.mapOfGDgdjs_9546Berry_959595sceneCode_9546GDBerry_95959595bushObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtsExt__DoubleClick__HasDoubleClicked.func(runtimeScene, "Left", null);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Death_scene", false);
}
}

}


};

gdjs.Berry_95sceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Berry_95sceneCode.GDBerry_9595bushObjects1.length = 0;
gdjs.Berry_95sceneCode.GDBerry_9595bushObjects2.length = 0;
gdjs.Berry_95sceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Berry_95sceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Berry_95sceneCode.GDTravelerObjects1.length = 0;
gdjs.Berry_95sceneCode.GDTravelerObjects2.length = 0;
gdjs.Berry_95sceneCode.GDInstruct_9595textObjects1.length = 0;
gdjs.Berry_95sceneCode.GDInstruct_9595textObjects2.length = 0;

gdjs.Berry_95sceneCode.eventsList0(runtimeScene);
gdjs.Berry_95sceneCode.GDBerry_9595bushObjects1.length = 0;
gdjs.Berry_95sceneCode.GDBerry_9595bushObjects2.length = 0;
gdjs.Berry_95sceneCode.GDNewSpriteObjects1.length = 0;
gdjs.Berry_95sceneCode.GDNewSpriteObjects2.length = 0;
gdjs.Berry_95sceneCode.GDTravelerObjects1.length = 0;
gdjs.Berry_95sceneCode.GDTravelerObjects2.length = 0;
gdjs.Berry_95sceneCode.GDInstruct_9595textObjects1.length = 0;
gdjs.Berry_95sceneCode.GDInstruct_9595textObjects2.length = 0;


return;

}

gdjs['Berry_95sceneCode'] = gdjs.Berry_95sceneCode;

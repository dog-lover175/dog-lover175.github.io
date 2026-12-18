gdjs.First_95Choice_95SceneCode = {};
gdjs.First_95Choice_95SceneCode.localVariables = [];
gdjs.First_95Choice_95SceneCode.idToCallbackMap = new Map();
gdjs.First_95Choice_95SceneCode.GDBerry_9595textObjects1= [];
gdjs.First_95Choice_95SceneCode.GDBerry_9595textObjects2= [];
gdjs.First_95Choice_95SceneCode.GDIntro_9595txtObjects1= [];
gdjs.First_95Choice_95SceneCode.GDIntro_9595txtObjects2= [];
gdjs.First_95Choice_95SceneCode.GDOr_9595textObjects1= [];
gdjs.First_95Choice_95SceneCode.GDOr_9595textObjects2= [];
gdjs.First_95Choice_95SceneCode.GDQuail_9595eggs_9595textObjects1= [];
gdjs.First_95Choice_95SceneCode.GDQuail_9595eggs_9595textObjects2= [];
gdjs.First_95Choice_95SceneCode.GDInstructions_9595textObjects1= [];
gdjs.First_95Choice_95SceneCode.GDInstructions_9595textObjects2= [];
gdjs.First_95Choice_95SceneCode.GDChoice_9595textObjects1= [];
gdjs.First_95Choice_95SceneCode.GDChoice_9595textObjects2= [];


gdjs.First_95Choice_95SceneCode.mapOfGDgdjs_9546First_959595Choice_959595SceneCode_9546GDQuail_95959595eggs_95959595textObjects1Objects = Hashtable.newFrom({"Quail_eggs_text": gdjs.First_95Choice_95SceneCode.GDQuail_9595eggs_9595textObjects1});
gdjs.First_95Choice_95SceneCode.mapOfGDgdjs_9546First_959595Choice_959595SceneCode_9546GDBerry_95959595textObjects1Objects = Hashtable.newFrom({"Berry_text": gdjs.First_95Choice_95SceneCode.GDBerry_9595textObjects1});
gdjs.First_95Choice_95SceneCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Quail_eggs_text"), gdjs.First_95Choice_95SceneCode.GDQuail_9595eggs_9595textObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.First_95Choice_95SceneCode.mapOfGDgdjs_9546First_959595Choice_959595SceneCode_9546GDQuail_95959595eggs_95959595textObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "QuailEgg_Scene", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Berry_text"), gdjs.First_95Choice_95SceneCode.GDBerry_9595textObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.First_95Choice_95SceneCode.mapOfGDgdjs_9546First_959595Choice_959595SceneCode_9546GDBerry_95959595textObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Berry_scene", false);
}
}

}


};

gdjs.First_95Choice_95SceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.First_95Choice_95SceneCode.GDBerry_9595textObjects1.length = 0;
gdjs.First_95Choice_95SceneCode.GDBerry_9595textObjects2.length = 0;
gdjs.First_95Choice_95SceneCode.GDIntro_9595txtObjects1.length = 0;
gdjs.First_95Choice_95SceneCode.GDIntro_9595txtObjects2.length = 0;
gdjs.First_95Choice_95SceneCode.GDOr_9595textObjects1.length = 0;
gdjs.First_95Choice_95SceneCode.GDOr_9595textObjects2.length = 0;
gdjs.First_95Choice_95SceneCode.GDQuail_9595eggs_9595textObjects1.length = 0;
gdjs.First_95Choice_95SceneCode.GDQuail_9595eggs_9595textObjects2.length = 0;
gdjs.First_95Choice_95SceneCode.GDInstructions_9595textObjects1.length = 0;
gdjs.First_95Choice_95SceneCode.GDInstructions_9595textObjects2.length = 0;
gdjs.First_95Choice_95SceneCode.GDChoice_9595textObjects1.length = 0;
gdjs.First_95Choice_95SceneCode.GDChoice_9595textObjects2.length = 0;

gdjs.First_95Choice_95SceneCode.eventsList0(runtimeScene);
gdjs.First_95Choice_95SceneCode.GDBerry_9595textObjects1.length = 0;
gdjs.First_95Choice_95SceneCode.GDBerry_9595textObjects2.length = 0;
gdjs.First_95Choice_95SceneCode.GDIntro_9595txtObjects1.length = 0;
gdjs.First_95Choice_95SceneCode.GDIntro_9595txtObjects2.length = 0;
gdjs.First_95Choice_95SceneCode.GDOr_9595textObjects1.length = 0;
gdjs.First_95Choice_95SceneCode.GDOr_9595textObjects2.length = 0;
gdjs.First_95Choice_95SceneCode.GDQuail_9595eggs_9595textObjects1.length = 0;
gdjs.First_95Choice_95SceneCode.GDQuail_9595eggs_9595textObjects2.length = 0;
gdjs.First_95Choice_95SceneCode.GDInstructions_9595textObjects1.length = 0;
gdjs.First_95Choice_95SceneCode.GDInstructions_9595textObjects2.length = 0;
gdjs.First_95Choice_95SceneCode.GDChoice_9595textObjects1.length = 0;
gdjs.First_95Choice_95SceneCode.GDChoice_9595textObjects2.length = 0;


return;

}

gdjs['First_95Choice_95SceneCode'] = gdjs.First_95Choice_95SceneCode;

gdjs.Normal_95SceneCode = {};
gdjs.Normal_95SceneCode.localVariables = [];
gdjs.Normal_95SceneCode.idToCallbackMap = new Map();
gdjs.Normal_95SceneCode.GDGrass_9595BlockObjects1= [];
gdjs.Normal_95SceneCode.GDGrass_9595BlockObjects2= [];
gdjs.Normal_95SceneCode.GDDirt_9595BlockObjects1= [];
gdjs.Normal_95SceneCode.GDDirt_9595BlockObjects2= [];
gdjs.Normal_95SceneCode.GDTravelerObjects1= [];
gdjs.Normal_95SceneCode.GDTravelerObjects2= [];
gdjs.Normal_95SceneCode.GDBackgroundObjects1= [];
gdjs.Normal_95SceneCode.GDBackgroundObjects2= [];
gdjs.Normal_95SceneCode.GDDecision_9595textObjects1= [];
gdjs.Normal_95SceneCode.GDDecision_9595textObjects2= [];
gdjs.Normal_95SceneCode.GDEdgeblockerObjects1= [];
gdjs.Normal_95SceneCode.GDEdgeblockerObjects2= [];


gdjs.Normal_95SceneCode.mapOfGDgdjs_9546Normal_959595SceneCode_9546GDTravelerObjects1Objects = Hashtable.newFrom({"Traveler": gdjs.Normal_95SceneCode.GDTravelerObjects1});
gdjs.Normal_95SceneCode.mapOfGDgdjs_9546Normal_959595SceneCode_9546GDDecision_95959595textObjects1Objects = Hashtable.newFrom({"Decision_text": gdjs.Normal_95SceneCode.GDDecision_9595textObjects1});
gdjs.Normal_95SceneCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Decision_text"), gdjs.Normal_95SceneCode.GDDecision_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("Traveler"), gdjs.Normal_95SceneCode.GDTravelerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Normal_95SceneCode.mapOfGDgdjs_9546Normal_959595SceneCode_9546GDTravelerObjects1Objects, gdjs.Normal_95SceneCode.mapOfGDgdjs_9546Normal_959595SceneCode_9546GDDecision_95959595textObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "First_Choice_Scene", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Traveler"), gdjs.Normal_95SceneCode.GDTravelerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Normal_95SceneCode.GDTravelerObjects1.length;i<l;++i) {
    if ( gdjs.Normal_95SceneCode.GDTravelerObjects1[i].getBehavior("PlatformerObject").canJump() ) {
        isConditionTrue_0 = true;
        gdjs.Normal_95SceneCode.GDTravelerObjects1[k] = gdjs.Normal_95SceneCode.GDTravelerObjects1[i];
        ++k;
    }
}
gdjs.Normal_95SceneCode.GDTravelerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Normal_95SceneCode.GDTravelerObjects1 */
{for(var i = 0, len = gdjs.Normal_95SceneCode.GDTravelerObjects1.length ;i < len;++i) {
    gdjs.Normal_95SceneCode.GDTravelerObjects1[i].getBehavior("Animation").setAnimationName("Walking Up");
}
}
}

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, 2, "", 0);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Traveler"), gdjs.Normal_95SceneCode.GDTravelerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Normal_95SceneCode.GDTravelerObjects1.length;i<l;++i) {
    if ( gdjs.Normal_95SceneCode.GDTravelerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle() ) {
        isConditionTrue_0 = true;
        gdjs.Normal_95SceneCode.GDTravelerObjects1[k] = gdjs.Normal_95SceneCode.GDTravelerObjects1[i];
        ++k;
    }
}
gdjs.Normal_95SceneCode.GDTravelerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Normal_95SceneCode.GDTravelerObjects1 */
{for(var i = 0, len = gdjs.Normal_95SceneCode.GDTravelerObjects1.length ;i < len;++i) {
    gdjs.Normal_95SceneCode.GDTravelerObjects1[i].getBehavior("Animation").setAnimationName("Walking Left");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Traveler"), gdjs.Normal_95SceneCode.GDTravelerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Normal_95SceneCode.GDTravelerObjects1.length;i<l;++i) {
    if ( gdjs.Normal_95SceneCode.GDTravelerObjects1[i].getBehavior("PlatformerObject").isJumping() ) {
        isConditionTrue_0 = true;
        gdjs.Normal_95SceneCode.GDTravelerObjects1[k] = gdjs.Normal_95SceneCode.GDTravelerObjects1[i];
        ++k;
    }
}
gdjs.Normal_95SceneCode.GDTravelerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Normal_95SceneCode.GDTravelerObjects1 */
{for(var i = 0, len = gdjs.Normal_95SceneCode.GDTravelerObjects1.length ;i < len;++i) {
    gdjs.Normal_95SceneCode.GDTravelerObjects1[i].getBehavior("Animation").setAnimationName("Walking Right");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Traveler"), gdjs.Normal_95SceneCode.GDTravelerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left"));
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Normal_95SceneCode.GDTravelerObjects1.length;i<l;++i) {
    if ( gdjs.Normal_95SceneCode.GDTravelerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle() ) {
        isConditionTrue_0 = true;
        gdjs.Normal_95SceneCode.GDTravelerObjects1[k] = gdjs.Normal_95SceneCode.GDTravelerObjects1[i];
        ++k;
    }
}
gdjs.Normal_95SceneCode.GDTravelerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Normal_95SceneCode.GDTravelerObjects1 */
{for(var i = 0, len = gdjs.Normal_95SceneCode.GDTravelerObjects1.length ;i < len;++i) {
    gdjs.Normal_95SceneCode.GDTravelerObjects1[i].getBehavior("Animation").setAnimationName("right idle");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Traveler"), gdjs.Normal_95SceneCode.GDTravelerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Normal_95SceneCode.GDTravelerObjects1.length;i<l;++i) {
    if ( gdjs.Normal_95SceneCode.GDTravelerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle() ) {
        isConditionTrue_0 = true;
        gdjs.Normal_95SceneCode.GDTravelerObjects1[k] = gdjs.Normal_95SceneCode.GDTravelerObjects1[i];
        ++k;
    }
}
gdjs.Normal_95SceneCode.GDTravelerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Normal_95SceneCode.GDTravelerObjects1 */
{for(var i = 0, len = gdjs.Normal_95SceneCode.GDTravelerObjects1.length ;i < len;++i) {
    gdjs.Normal_95SceneCode.GDTravelerObjects1[i].getBehavior("Animation").setAnimationName("Walking Right");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Traveler"), gdjs.Normal_95SceneCode.GDTravelerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Normal_95SceneCode.GDTravelerObjects1.length;i<l;++i) {
    if ( !(gdjs.Normal_95SceneCode.GDTravelerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle()) ) {
        isConditionTrue_0 = true;
        gdjs.Normal_95SceneCode.GDTravelerObjects1[k] = gdjs.Normal_95SceneCode.GDTravelerObjects1[i];
        ++k;
    }
}
gdjs.Normal_95SceneCode.GDTravelerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Normal_95SceneCode.GDTravelerObjects1 */
{for(var i = 0, len = gdjs.Normal_95SceneCode.GDTravelerObjects1.length ;i < len;++i) {
    gdjs.Normal_95SceneCode.GDTravelerObjects1[i].getBehavior("Animation").setAnimationName("Leftidle");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Traveler"), gdjs.Normal_95SceneCode.GDTravelerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Normal_95SceneCode.GDTravelerObjects1.length;i<l;++i) {
    if ( !(gdjs.Normal_95SceneCode.GDTravelerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle()) ) {
        isConditionTrue_0 = true;
        gdjs.Normal_95SceneCode.GDTravelerObjects1[k] = gdjs.Normal_95SceneCode.GDTravelerObjects1[i];
        ++k;
    }
}
gdjs.Normal_95SceneCode.GDTravelerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Normal_95SceneCode.GDTravelerObjects1 */
{for(var i = 0, len = gdjs.Normal_95SceneCode.GDTravelerObjects1.length ;i < len;++i) {
    gdjs.Normal_95SceneCode.GDTravelerObjects1[i].getBehavior("Animation").setAnimationName("idle down");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Edgeblocker"), gdjs.Normal_95SceneCode.GDEdgeblockerObjects1);
{for(var i = 0, len = gdjs.Normal_95SceneCode.GDEdgeblockerObjects1.length ;i < len;++i) {
    gdjs.Normal_95SceneCode.GDEdgeblockerObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.camera.clampCamera(runtimeScene, 98, -154, 3443, 761, "", 0);
}
}

}


};

gdjs.Normal_95SceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Normal_95SceneCode.GDGrass_9595BlockObjects1.length = 0;
gdjs.Normal_95SceneCode.GDGrass_9595BlockObjects2.length = 0;
gdjs.Normal_95SceneCode.GDDirt_9595BlockObjects1.length = 0;
gdjs.Normal_95SceneCode.GDDirt_9595BlockObjects2.length = 0;
gdjs.Normal_95SceneCode.GDTravelerObjects1.length = 0;
gdjs.Normal_95SceneCode.GDTravelerObjects2.length = 0;
gdjs.Normal_95SceneCode.GDBackgroundObjects1.length = 0;
gdjs.Normal_95SceneCode.GDBackgroundObjects2.length = 0;
gdjs.Normal_95SceneCode.GDDecision_9595textObjects1.length = 0;
gdjs.Normal_95SceneCode.GDDecision_9595textObjects2.length = 0;
gdjs.Normal_95SceneCode.GDEdgeblockerObjects1.length = 0;
gdjs.Normal_95SceneCode.GDEdgeblockerObjects2.length = 0;

gdjs.Normal_95SceneCode.eventsList0(runtimeScene);
gdjs.Normal_95SceneCode.GDGrass_9595BlockObjects1.length = 0;
gdjs.Normal_95SceneCode.GDGrass_9595BlockObjects2.length = 0;
gdjs.Normal_95SceneCode.GDDirt_9595BlockObjects1.length = 0;
gdjs.Normal_95SceneCode.GDDirt_9595BlockObjects2.length = 0;
gdjs.Normal_95SceneCode.GDTravelerObjects1.length = 0;
gdjs.Normal_95SceneCode.GDTravelerObjects2.length = 0;
gdjs.Normal_95SceneCode.GDBackgroundObjects1.length = 0;
gdjs.Normal_95SceneCode.GDBackgroundObjects2.length = 0;
gdjs.Normal_95SceneCode.GDDecision_9595textObjects1.length = 0;
gdjs.Normal_95SceneCode.GDDecision_9595textObjects2.length = 0;
gdjs.Normal_95SceneCode.GDEdgeblockerObjects1.length = 0;
gdjs.Normal_95SceneCode.GDEdgeblockerObjects2.length = 0;


return;

}

gdjs['Normal_95SceneCode'] = gdjs.Normal_95SceneCode;

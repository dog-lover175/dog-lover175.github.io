gdjs.Option2_95sceneCode = {};
gdjs.Option2_95sceneCode.localVariables = [];
gdjs.Option2_95sceneCode.idToCallbackMap = new Map();
gdjs.Option2_95sceneCode.GDGrassObjects1= [];
gdjs.Option2_95sceneCode.GDGrassObjects2= [];
gdjs.Option2_95sceneCode.GDDirtObjects1= [];
gdjs.Option2_95sceneCode.GDDirtObjects2= [];
gdjs.Option2_95sceneCode.GDTravelerObjects1= [];
gdjs.Option2_95sceneCode.GDTravelerObjects2= [];
gdjs.Option2_95sceneCode.GDEdgeblockerObjects1= [];
gdjs.Option2_95sceneCode.GDEdgeblockerObjects2= [];
gdjs.Option2_95sceneCode.GDBackgroundObjects1= [];
gdjs.Option2_95sceneCode.GDBackgroundObjects2= [];
gdjs.Option2_95sceneCode.GDDie_9595Objects1= [];
gdjs.Option2_95sceneCode.GDDie_9595Objects2= [];
gdjs.Option2_95sceneCode.GDEdgeblocker2Objects1= [];
gdjs.Option2_95sceneCode.GDEdgeblocker2Objects2= [];


gdjs.Option2_95sceneCode.mapOfGDgdjs_9546Option2_959595sceneCode_9546GDTravelerObjects1Objects = Hashtable.newFrom({"Traveler": gdjs.Option2_95sceneCode.GDTravelerObjects1});
gdjs.Option2_95sceneCode.mapOfGDgdjs_9546Option2_959595sceneCode_9546GDDie_95959595Objects1Objects = Hashtable.newFrom({"Die_": gdjs.Option2_95sceneCode.GDDie_9595Objects1});
gdjs.Option2_95sceneCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Edgeblocker"), gdjs.Option2_95sceneCode.GDEdgeblockerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Edgeblocker2"), gdjs.Option2_95sceneCode.GDEdgeblocker2Objects1);
{for(var i = 0, len = gdjs.Option2_95sceneCode.GDEdgeblocker2Objects1.length ;i < len;++i) {
    gdjs.Option2_95sceneCode.GDEdgeblocker2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Option2_95sceneCode.GDEdgeblockerObjects1.length ;i < len;++i) {
    gdjs.Option2_95sceneCode.GDEdgeblockerObjects1[i].hide();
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

gdjs.copyArray(runtimeScene.getObjects("Traveler"), gdjs.Option2_95sceneCode.GDTravelerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Option2_95sceneCode.GDTravelerObjects1.length;i<l;++i) {
    if ( gdjs.Option2_95sceneCode.GDTravelerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle() ) {
        isConditionTrue_0 = true;
        gdjs.Option2_95sceneCode.GDTravelerObjects1[k] = gdjs.Option2_95sceneCode.GDTravelerObjects1[i];
        ++k;
    }
}
gdjs.Option2_95sceneCode.GDTravelerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Option2_95sceneCode.GDTravelerObjects1 */
{for(var i = 0, len = gdjs.Option2_95sceneCode.GDTravelerObjects1.length ;i < len;++i) {
    gdjs.Option2_95sceneCode.GDTravelerObjects1[i].getBehavior("Animation").setAnimationName("Walking Left");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Traveler"), gdjs.Option2_95sceneCode.GDTravelerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Option2_95sceneCode.GDTravelerObjects1.length;i<l;++i) {
    if ( gdjs.Option2_95sceneCode.GDTravelerObjects1[i].getBehavior("PlatformerObject").isJumping() ) {
        isConditionTrue_0 = true;
        gdjs.Option2_95sceneCode.GDTravelerObjects1[k] = gdjs.Option2_95sceneCode.GDTravelerObjects1[i];
        ++k;
    }
}
gdjs.Option2_95sceneCode.GDTravelerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Option2_95sceneCode.GDTravelerObjects1 */
{for(var i = 0, len = gdjs.Option2_95sceneCode.GDTravelerObjects1.length ;i < len;++i) {
    gdjs.Option2_95sceneCode.GDTravelerObjects1[i].getBehavior("Animation").setAnimationName("Walking Right");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Traveler"), gdjs.Option2_95sceneCode.GDTravelerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left"));
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Option2_95sceneCode.GDTravelerObjects1.length;i<l;++i) {
    if ( gdjs.Option2_95sceneCode.GDTravelerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle() ) {
        isConditionTrue_0 = true;
        gdjs.Option2_95sceneCode.GDTravelerObjects1[k] = gdjs.Option2_95sceneCode.GDTravelerObjects1[i];
        ++k;
    }
}
gdjs.Option2_95sceneCode.GDTravelerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Option2_95sceneCode.GDTravelerObjects1 */
{for(var i = 0, len = gdjs.Option2_95sceneCode.GDTravelerObjects1.length ;i < len;++i) {
    gdjs.Option2_95sceneCode.GDTravelerObjects1[i].getBehavior("Animation").setAnimationName("right idle");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Traveler"), gdjs.Option2_95sceneCode.GDTravelerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Option2_95sceneCode.GDTravelerObjects1.length;i<l;++i) {
    if ( gdjs.Option2_95sceneCode.GDTravelerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle() ) {
        isConditionTrue_0 = true;
        gdjs.Option2_95sceneCode.GDTravelerObjects1[k] = gdjs.Option2_95sceneCode.GDTravelerObjects1[i];
        ++k;
    }
}
gdjs.Option2_95sceneCode.GDTravelerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Option2_95sceneCode.GDTravelerObjects1 */
{for(var i = 0, len = gdjs.Option2_95sceneCode.GDTravelerObjects1.length ;i < len;++i) {
    gdjs.Option2_95sceneCode.GDTravelerObjects1[i].getBehavior("Animation").setAnimationName("Walking Right");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Traveler"), gdjs.Option2_95sceneCode.GDTravelerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Option2_95sceneCode.GDTravelerObjects1.length;i<l;++i) {
    if ( !(gdjs.Option2_95sceneCode.GDTravelerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle()) ) {
        isConditionTrue_0 = true;
        gdjs.Option2_95sceneCode.GDTravelerObjects1[k] = gdjs.Option2_95sceneCode.GDTravelerObjects1[i];
        ++k;
    }
}
gdjs.Option2_95sceneCode.GDTravelerObjects1.length = k;
}
if (isConditionTrue_0) {
/* Reuse gdjs.Option2_95sceneCode.GDTravelerObjects1 */
{for(var i = 0, len = gdjs.Option2_95sceneCode.GDTravelerObjects1.length ;i < len;++i) {
    gdjs.Option2_95sceneCode.GDTravelerObjects1[i].getBehavior("Animation").setAnimationName("Leftidle");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Traveler"), gdjs.Option2_95sceneCode.GDTravelerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Option2_95sceneCode.GDTravelerObjects1.length;i<l;++i) {
    if ( !(gdjs.Option2_95sceneCode.GDTravelerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle()) ) {
        isConditionTrue_0 = true;
        gdjs.Option2_95sceneCode.GDTravelerObjects1[k] = gdjs.Option2_95sceneCode.GDTravelerObjects1[i];
        ++k;
    }
}
gdjs.Option2_95sceneCode.GDTravelerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Option2_95sceneCode.GDTravelerObjects1 */
{for(var i = 0, len = gdjs.Option2_95sceneCode.GDTravelerObjects1.length ;i < len;++i) {
    gdjs.Option2_95sceneCode.GDTravelerObjects1[i].getBehavior("Animation").setAnimationName("idle down");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Die_"), gdjs.Option2_95sceneCode.GDDie_9595Objects1);
gdjs.copyArray(runtimeScene.getObjects("Traveler"), gdjs.Option2_95sceneCode.GDTravelerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Option2_95sceneCode.mapOfGDgdjs_9546Option2_959595sceneCode_9546GDTravelerObjects1Objects, gdjs.Option2_95sceneCode.mapOfGDgdjs_9546Option2_959595sceneCode_9546GDDie_95959595Objects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "DeathScene2", false);
}
}

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.camera.clampCamera(runtimeScene, 2, -142, 1271, 732, "", 0);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Traveler"), gdjs.Option2_95sceneCode.GDTravelerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Option2_95sceneCode.GDTravelerObjects1.length;i<l;++i) {
    if ( gdjs.Option2_95sceneCode.GDTravelerObjects1[i].getBehavior("PlatformerObject").isJumping() ) {
        isConditionTrue_0 = true;
        gdjs.Option2_95sceneCode.GDTravelerObjects1[k] = gdjs.Option2_95sceneCode.GDTravelerObjects1[i];
        ++k;
    }
}
gdjs.Option2_95sceneCode.GDTravelerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
}
if (isConditionTrue_0) {
/* Reuse gdjs.Option2_95sceneCode.GDTravelerObjects1 */
{for(var i = 0, len = gdjs.Option2_95sceneCode.GDTravelerObjects1.length ;i < len;++i) {
    gdjs.Option2_95sceneCode.GDTravelerObjects1[i].getBehavior("Animation").setAnimationName("Walking Right");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Traveler"), gdjs.Option2_95sceneCode.GDTravelerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Option2_95sceneCode.GDTravelerObjects1.length;i<l;++i) {
    if ( gdjs.Option2_95sceneCode.GDTravelerObjects1[i].getBehavior("PlatformerObject").isJumping() ) {
        isConditionTrue_0 = true;
        gdjs.Option2_95sceneCode.GDTravelerObjects1[k] = gdjs.Option2_95sceneCode.GDTravelerObjects1[i];
        ++k;
    }
}
gdjs.Option2_95sceneCode.GDTravelerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
/* Reuse gdjs.Option2_95sceneCode.GDTravelerObjects1 */
{for(var i = 0, len = gdjs.Option2_95sceneCode.GDTravelerObjects1.length ;i < len;++i) {
    gdjs.Option2_95sceneCode.GDTravelerObjects1[i].getBehavior("Animation").setAnimationName("Walking Left");
}
}
}

}


};

gdjs.Option2_95sceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Option2_95sceneCode.GDGrassObjects1.length = 0;
gdjs.Option2_95sceneCode.GDGrassObjects2.length = 0;
gdjs.Option2_95sceneCode.GDDirtObjects1.length = 0;
gdjs.Option2_95sceneCode.GDDirtObjects2.length = 0;
gdjs.Option2_95sceneCode.GDTravelerObjects1.length = 0;
gdjs.Option2_95sceneCode.GDTravelerObjects2.length = 0;
gdjs.Option2_95sceneCode.GDEdgeblockerObjects1.length = 0;
gdjs.Option2_95sceneCode.GDEdgeblockerObjects2.length = 0;
gdjs.Option2_95sceneCode.GDBackgroundObjects1.length = 0;
gdjs.Option2_95sceneCode.GDBackgroundObjects2.length = 0;
gdjs.Option2_95sceneCode.GDDie_9595Objects1.length = 0;
gdjs.Option2_95sceneCode.GDDie_9595Objects2.length = 0;
gdjs.Option2_95sceneCode.GDEdgeblocker2Objects1.length = 0;
gdjs.Option2_95sceneCode.GDEdgeblocker2Objects2.length = 0;

gdjs.Option2_95sceneCode.eventsList0(runtimeScene);
gdjs.Option2_95sceneCode.GDGrassObjects1.length = 0;
gdjs.Option2_95sceneCode.GDGrassObjects2.length = 0;
gdjs.Option2_95sceneCode.GDDirtObjects1.length = 0;
gdjs.Option2_95sceneCode.GDDirtObjects2.length = 0;
gdjs.Option2_95sceneCode.GDTravelerObjects1.length = 0;
gdjs.Option2_95sceneCode.GDTravelerObjects2.length = 0;
gdjs.Option2_95sceneCode.GDEdgeblockerObjects1.length = 0;
gdjs.Option2_95sceneCode.GDEdgeblockerObjects2.length = 0;
gdjs.Option2_95sceneCode.GDBackgroundObjects1.length = 0;
gdjs.Option2_95sceneCode.GDBackgroundObjects2.length = 0;
gdjs.Option2_95sceneCode.GDDie_9595Objects1.length = 0;
gdjs.Option2_95sceneCode.GDDie_9595Objects2.length = 0;
gdjs.Option2_95sceneCode.GDEdgeblocker2Objects1.length = 0;
gdjs.Option2_95sceneCode.GDEdgeblocker2Objects2.length = 0;


return;

}

gdjs['Option2_95sceneCode'] = gdjs.Option2_95sceneCode;

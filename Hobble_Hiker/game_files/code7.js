gdjs.Normal_95scene2Code = {};
gdjs.Normal_95scene2Code.localVariables = [];
gdjs.Normal_95scene2Code.idToCallbackMap = new Map();
gdjs.Normal_95scene2Code.GDBackgroundObjects1= [];
gdjs.Normal_95scene2Code.GDBackgroundObjects2= [];
gdjs.Normal_95scene2Code.GDTravelerObjects1= [];
gdjs.Normal_95scene2Code.GDTravelerObjects2= [];
gdjs.Normal_95scene2Code.GDGrass_9595BlockObjects1= [];
gdjs.Normal_95scene2Code.GDGrass_9595BlockObjects2= [];
gdjs.Normal_95scene2Code.GDDirt_9595BlockObjects1= [];
gdjs.Normal_95scene2Code.GDDirt_9595BlockObjects2= [];
gdjs.Normal_95scene2Code.GDSecond_9595choice_9595textObjects1= [];
gdjs.Normal_95scene2Code.GDSecond_9595choice_9595textObjects2= [];
gdjs.Normal_95scene2Code.GDEdgeblockerObjects1= [];
gdjs.Normal_95scene2Code.GDEdgeblockerObjects2= [];


gdjs.Normal_95scene2Code.mapOfGDgdjs_9546Normal_959595scene2Code_9546GDTravelerObjects1Objects = Hashtable.newFrom({"Traveler": gdjs.Normal_95scene2Code.GDTravelerObjects1});
gdjs.Normal_95scene2Code.mapOfGDgdjs_9546Normal_959595scene2Code_9546GDSecond_95959595choice_95959595textObjects1Objects = Hashtable.newFrom({"Second_choice_text": gdjs.Normal_95scene2Code.GDSecond_9595choice_9595textObjects1});
gdjs.Normal_95scene2Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Traveler"), gdjs.Normal_95scene2Code.GDTravelerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Normal_95scene2Code.GDTravelerObjects1.length;i<l;++i) {
    if ( gdjs.Normal_95scene2Code.GDTravelerObjects1[i].getBehavior("PlatformerObject").isJumping() ) {
        isConditionTrue_0 = true;
        gdjs.Normal_95scene2Code.GDTravelerObjects1[k] = gdjs.Normal_95scene2Code.GDTravelerObjects1[i];
        ++k;
    }
}
gdjs.Normal_95scene2Code.GDTravelerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Normal_95scene2Code.GDTravelerObjects1 */
{for(var i = 0, len = gdjs.Normal_95scene2Code.GDTravelerObjects1.length ;i < len;++i) {
    gdjs.Normal_95scene2Code.GDTravelerObjects1[i].getBehavior("Animation").setAnimationName("Walking Right");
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

gdjs.copyArray(runtimeScene.getObjects("Traveler"), gdjs.Normal_95scene2Code.GDTravelerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Normal_95scene2Code.GDTravelerObjects1.length;i<l;++i) {
    if ( gdjs.Normal_95scene2Code.GDTravelerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle() ) {
        isConditionTrue_0 = true;
        gdjs.Normal_95scene2Code.GDTravelerObjects1[k] = gdjs.Normal_95scene2Code.GDTravelerObjects1[i];
        ++k;
    }
}
gdjs.Normal_95scene2Code.GDTravelerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space"));
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Normal_95scene2Code.GDTravelerObjects1 */
{for(var i = 0, len = gdjs.Normal_95scene2Code.GDTravelerObjects1.length ;i < len;++i) {
    gdjs.Normal_95scene2Code.GDTravelerObjects1[i].getBehavior("Animation").setAnimationName("Walking Left");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Traveler"), gdjs.Normal_95scene2Code.GDTravelerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isKeyPressed(runtimeScene, "Left"));
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Normal_95scene2Code.GDTravelerObjects1.length;i<l;++i) {
    if ( gdjs.Normal_95scene2Code.GDTravelerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle() ) {
        isConditionTrue_0 = true;
        gdjs.Normal_95scene2Code.GDTravelerObjects1[k] = gdjs.Normal_95scene2Code.GDTravelerObjects1[i];
        ++k;
    }
}
gdjs.Normal_95scene2Code.GDTravelerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space"));
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Normal_95scene2Code.GDTravelerObjects1 */
{for(var i = 0, len = gdjs.Normal_95scene2Code.GDTravelerObjects1.length ;i < len;++i) {
    gdjs.Normal_95scene2Code.GDTravelerObjects1[i].getBehavior("Animation").setAnimationName("Walking Down");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Traveler"), gdjs.Normal_95scene2Code.GDTravelerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Normal_95scene2Code.GDTravelerObjects1.length;i<l;++i) {
    if ( gdjs.Normal_95scene2Code.GDTravelerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle() ) {
        isConditionTrue_0 = true;
        gdjs.Normal_95scene2Code.GDTravelerObjects1[k] = gdjs.Normal_95scene2Code.GDTravelerObjects1[i];
        ++k;
    }
}
gdjs.Normal_95scene2Code.GDTravelerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space"));
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Normal_95scene2Code.GDTravelerObjects1 */
{for(var i = 0, len = gdjs.Normal_95scene2Code.GDTravelerObjects1.length ;i < len;++i) {
    gdjs.Normal_95scene2Code.GDTravelerObjects1[i].getBehavior("Animation").setAnimationName("Walking Right");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Traveler"), gdjs.Normal_95scene2Code.GDTravelerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Right");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Normal_95scene2Code.GDTravelerObjects1.length;i<l;++i) {
    if ( !(gdjs.Normal_95scene2Code.GDTravelerObjects1[i].getBehavior("PlatformerObject").isMovingEvenALittle()) ) {
        isConditionTrue_0 = true;
        gdjs.Normal_95scene2Code.GDTravelerObjects1[k] = gdjs.Normal_95scene2Code.GDTravelerObjects1[i];
        ++k;
    }
}
gdjs.Normal_95scene2Code.GDTravelerObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space"));
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Normal_95scene2Code.GDTravelerObjects1 */
{for(var i = 0, len = gdjs.Normal_95scene2Code.GDTravelerObjects1.length ;i < len;++i) {
    gdjs.Normal_95scene2Code.GDTravelerObjects1[i].getBehavior("Animation").setAnimationName("Walking Down");
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Second_choice_text"), gdjs.Normal_95scene2Code.GDSecond_9595choice_9595textObjects1);
gdjs.copyArray(runtimeScene.getObjects("Traveler"), gdjs.Normal_95scene2Code.GDTravelerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Normal_95scene2Code.mapOfGDgdjs_9546Normal_959595scene2Code_9546GDTravelerObjects1Objects, gdjs.Normal_95scene2Code.mapOfGDgdjs_9546Normal_959595scene2Code_9546GDSecond_95959595choice_95959595textObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Second_choice_scene", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Edgeblocker"), gdjs.Normal_95scene2Code.GDEdgeblockerObjects1);
{for(var i = 0, len = gdjs.Normal_95scene2Code.GDEdgeblockerObjects1.length ;i < len;++i) {
    gdjs.Normal_95scene2Code.GDEdgeblockerObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.camera.clampCamera(runtimeScene, -95, -193, 3132, 737, "", 0);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.Normal_95scene2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Normal_95scene2Code.GDBackgroundObjects1.length = 0;
gdjs.Normal_95scene2Code.GDBackgroundObjects2.length = 0;
gdjs.Normal_95scene2Code.GDTravelerObjects1.length = 0;
gdjs.Normal_95scene2Code.GDTravelerObjects2.length = 0;
gdjs.Normal_95scene2Code.GDGrass_9595BlockObjects1.length = 0;
gdjs.Normal_95scene2Code.GDGrass_9595BlockObjects2.length = 0;
gdjs.Normal_95scene2Code.GDDirt_9595BlockObjects1.length = 0;
gdjs.Normal_95scene2Code.GDDirt_9595BlockObjects2.length = 0;
gdjs.Normal_95scene2Code.GDSecond_9595choice_9595textObjects1.length = 0;
gdjs.Normal_95scene2Code.GDSecond_9595choice_9595textObjects2.length = 0;
gdjs.Normal_95scene2Code.GDEdgeblockerObjects1.length = 0;
gdjs.Normal_95scene2Code.GDEdgeblockerObjects2.length = 0;

gdjs.Normal_95scene2Code.eventsList0(runtimeScene);
gdjs.Normal_95scene2Code.GDBackgroundObjects1.length = 0;
gdjs.Normal_95scene2Code.GDBackgroundObjects2.length = 0;
gdjs.Normal_95scene2Code.GDTravelerObjects1.length = 0;
gdjs.Normal_95scene2Code.GDTravelerObjects2.length = 0;
gdjs.Normal_95scene2Code.GDGrass_9595BlockObjects1.length = 0;
gdjs.Normal_95scene2Code.GDGrass_9595BlockObjects2.length = 0;
gdjs.Normal_95scene2Code.GDDirt_9595BlockObjects1.length = 0;
gdjs.Normal_95scene2Code.GDDirt_9595BlockObjects2.length = 0;
gdjs.Normal_95scene2Code.GDSecond_9595choice_9595textObjects1.length = 0;
gdjs.Normal_95scene2Code.GDSecond_9595choice_9595textObjects2.length = 0;
gdjs.Normal_95scene2Code.GDEdgeblockerObjects1.length = 0;
gdjs.Normal_95scene2Code.GDEdgeblockerObjects2.length = 0;


return;

}

gdjs['Normal_95scene2Code'] = gdjs.Normal_95scene2Code;

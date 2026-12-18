gdjs.DeathScene2Code = {};
gdjs.DeathScene2Code.localVariables = [];
gdjs.DeathScene2Code.idToCallbackMap = new Map();
gdjs.DeathScene2Code.GDDeath_9595textObjects1= [];
gdjs.DeathScene2Code.GDDeath_9595textObjects2= [];
gdjs.DeathScene2Code.GDNewTextObjects1= [];
gdjs.DeathScene2Code.GDNewTextObjects2= [];
gdjs.DeathScene2Code.GDPlay_9595again_9595buttonObjects1= [];
gdjs.DeathScene2Code.GDPlay_9595again_9595buttonObjects2= [];


gdjs.DeathScene2Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Play_again_button"), gdjs.DeathScene2Code.GDPlay_9595again_9595buttonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.DeathScene2Code.GDPlay_9595again_9595buttonObjects1.length;i<l;++i) {
    if ( gdjs.DeathScene2Code.GDPlay_9595again_9595buttonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.DeathScene2Code.GDPlay_9595again_9595buttonObjects1[k] = gdjs.DeathScene2Code.GDPlay_9595again_9595buttonObjects1[i];
        ++k;
    }
}
gdjs.DeathScene2Code.GDPlay_9595again_9595buttonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Normal_Scene", false);
}
}

}


};

gdjs.DeathScene2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.DeathScene2Code.GDDeath_9595textObjects1.length = 0;
gdjs.DeathScene2Code.GDDeath_9595textObjects2.length = 0;
gdjs.DeathScene2Code.GDNewTextObjects1.length = 0;
gdjs.DeathScene2Code.GDNewTextObjects2.length = 0;
gdjs.DeathScene2Code.GDPlay_9595again_9595buttonObjects1.length = 0;
gdjs.DeathScene2Code.GDPlay_9595again_9595buttonObjects2.length = 0;

gdjs.DeathScene2Code.eventsList0(runtimeScene);
gdjs.DeathScene2Code.GDDeath_9595textObjects1.length = 0;
gdjs.DeathScene2Code.GDDeath_9595textObjects2.length = 0;
gdjs.DeathScene2Code.GDNewTextObjects1.length = 0;
gdjs.DeathScene2Code.GDNewTextObjects2.length = 0;
gdjs.DeathScene2Code.GDPlay_9595again_9595buttonObjects1.length = 0;
gdjs.DeathScene2Code.GDPlay_9595again_9595buttonObjects2.length = 0;


return;

}

gdjs['DeathScene2Code'] = gdjs.DeathScene2Code;

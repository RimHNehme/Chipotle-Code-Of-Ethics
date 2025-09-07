function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5to4WMDsq4I":
        Script1();
        break;
      case "5migNfHHm8J":
        Script2();
        break;
      case "5hlhYjdQM4n":
        Script3();
        break;
      case "6rWPrMLYzxz":
        Script4();
        break;
      case "6CtEPp9n3Ek":
        Script5();
        break;
      case "69Q405OIo9A":
        Script6();
        break;
      case "69Hhq9NwQiC":
        Script7();
        break;
      case "6ZCa3nwahwN":
        Script8();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
window.Script1 = function()
{
  player.once(() => {
const target = object('64dJSeUycEK');
const duration = 750;
const easing = 'ease-out';
const id = '60xVoluw0cV';
const pulseAmount = 0.07;
const delay = 0;
addToTimeline(
target.animate([
{ scale: '1' }, { scale: `${1 + pulseAmount}` },
{ scale: '1' }, { scale: `${1 + pulseAmount}` },
{ scale: '1' }
],
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script2 = function()
{
  const target = object('64dJSeUycEK');
const duration = 750;
const easing = 'ease-out';
const id = '60xVoluw0cV';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate([
{ scale: '1' }, { scale: `${1 + pulseAmount}` },
{ scale: '1' }, { scale: `${1 + pulseAmount}` },
{ scale: '1' }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script3 = function()
{
  const target = object('64dJSeUycEK');
const duration = 750;
const easing = 'ease-out';
const id = '6eSQAV27iL2';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script4 = function()
{
  const target = object('5mwHedPoxCP');
const duration = 750;
const easing = 'ease-out';
const id = '6bfM1qx5aXZ';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate([
{ scale: '1' }, { scale: `${1 + pulseAmount}` },
{ scale: '1' }, { scale: `${1 + pulseAmount}` },
{ scale: '1' }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script5 = function()
{
  player.once(() => {
const target = object('5oJqqe5C8hI');
const duration = 750;
const easing = 'ease-out';
const id = '60xVoluw0cV';
const pulseAmount = 0.07;
const delay = 0;
addToTimeline(
target.animate([
{ scale: '1' }, { scale: `${1 + pulseAmount}` },
{ scale: '1' }, { scale: `${1 + pulseAmount}` },
{ scale: '1' }
],
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script6 = function()
{
  const target = object('5oJqqe5C8hI');
const duration = 750;
const easing = 'ease-out';
const id = '60xVoluw0cV';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate([
{ scale: '1' }, { scale: `${1 + pulseAmount}` },
{ scale: '1' }, { scale: `${1 + pulseAmount}` },
{ scale: '1' }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script7 = function()
{
  const target = object('5oJqqe5C8hI');
const duration = 750;
const easing = 'ease-out';
const id = '6eSQAV27iL2';
const growAmount = 0.2;
player.addForTriggers(
id,
target.animate([
{ scale: `${1 + growAmount}` }
],
  { fill: 'forwards', duration, easing }
)
);
}

window.Script8 = function()
{
  const target = object('6kFjmvRT549');
const duration = 750;
const easing = 'ease-out';
const id = '6bfM1qx5aXZ';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate([
{ scale: '1' }, { scale: `${1 + pulseAmount}` },
{ scale: '1' }, { scale: `${1 + pulseAmount}` },
{ scale: '1' }
],
  { fill: 'forwards', duration, easing }
)
);
}

};

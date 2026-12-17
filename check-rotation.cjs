const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const vm = require('node:vm');
const load = name => readFileSync(__dirname + '/scripts/' + name + '.js', 'utf8');
function run(fps) {
  const scene = vm.createContext({window: {addEventListener() {}}, requestAnimationFrame() {}});
  for (const name of ['config', 'app', 'index']) vm.runInContext(load(name), scene);
  vm.runInContext(`
    app.stats = app.controls = { update() {} };
    app.renderer = { render() {} };
    groups.globe = { rotation: { y: 0 } };
  `, scene);
  const update = ms => scene.window.app.update(ms);
  for (let i = 0; i <= fps; i++) update(i * 1000 / fps);
  const angle = () => vm.runInContext('groups.globe.rotation.y', scene);
  assert.ok(Math.abs(angle() + 0.15) < 1e-9);
  update(60000);
  assert.ok(Math.abs(angle() + 0.165) < 1e-9);
  vm.runInContext('animations.rotateGlobe = false', scene);
  const paused = angle();
  update(60016);
  assert.equal(angle(), paused);
}
for (const fps of [30, 60, 120]) run(fps);
console.log('Globe rotation, resume cap and pause passed');

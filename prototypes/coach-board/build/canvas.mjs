// Writes the canvas index: every artboard's place, size and title, row by row.
import { writeFileSync, mkdirSync } from 'node:fs';
mkdirSync(new URL('../project/', import.meta.url), { recursive: true });
const W = 1440, GAP = 80, ROWGAP = 120, NOTE = 300, PW = 390, PH = 844;
const boards = {}, order = [], notes = {};
let y = 0;
const web = (name, x, h, title) => { boards[name + '.dc.html'] = { x, y, w: W, h, title, expand: 'fill', is_interactive: true }; order.push(name + '.dc.html'); return h; };
const row = (items, startX = 0) => { let x = startX, tall = 0; for (const [name, h, title] of items) { tall = Math.max(tall, web(name, x, h, title)); x += W + GAP; } return tall; };
const note = (id, text, maxW) => { notes[id] = { x: 0, y: y - NOTE, text, kind: 'title1', maxW }; };

note('t0', 'Start here: the flow, then sign-up and log in', 6000);
let tall = row([['Flow', 1980, 'Start here · The flow: who sees what'], ['Join', 900, 'Sign-up 1 · Join free, the member'], ['Apply', 1010, 'Sign-up 2 · Apply to coach'], ['Login', 800, 'Sign-up 3 · Log in']]);
y += tall + ROWGAP + NOTE;
note('t1', 'Shape Coach Board: click-through preview with example data', 4480);
tall = row([['Main', 1200, '1 · The Board (website)'], ['Light', 1200, '2 · The Board, light'], ['Quiet', 1200, '3 · A quiet week, close to today']]);
tall = Math.max(tall, row([['Customize', 1180, '8 · Make it yours, the coach customizes'], ['Dashboard', 1200, '9 · Coach dashboard: Today'], ['Clients', 1340, '9b · Coach dashboard: Clients'], ['Business', 1380, '9c · Coach dashboard: Business']], 5030));
y += tall + ROWGAP;
tall = row([['Coaches', 1320, '4 · All coaches'], ['Profile', 2360, '6 · Coach profile'], ['ProfileNew', 1890, '7 · Profile of a coach who just listed']]);
y += tall + ROWGAP + NOTE;
note('t2', 'Website pages: compare, calendar, see the program', 4480);
tall = row([['Compare', 1200, '10 · Compare two coaches'], ['Calendar', 1250, '11 · Calendar'], ['Program', 1370, '12 · See the program']]);
y += tall + ROWGAP + NOTE;
note('t4', 'New: leaderboard, challenges, watchlist, and what a coach would earn', 6000);
tall = row([['Leaderboard', 1260, '13 · Leaderboard'], ['Challenges', 1180, '14 · Challenges'], ['Watchlist', 940, '15 · Watchlist'], ['Earn', 1020, '16 · Coach on Shape: what you would earn']]);
y += tall + ROWGAP + NOTE;
note('t5', 'The member’s own pages in the new look: calm, the one thing to do first', 6000);
tall = row([['MyToday', 1130, '17 · Member: Today'], ['MyWorkouts', 1260, '18 · Member: Workouts'], ['MyNutrition', 1080, '19 · Member: Nutrition'], ['MyProgress', 1280, '20 · Member: Progress'], ['MyTeam', 1000, '21 · Member: Team'], ['MyScore', 1180, '22 · Member: Score']]);
y += tall + ROWGAP + NOTE;
note('t3', 'The app: one phone you tap through, shown opened on eight screens', 3680);
const phones = [['Phone', '5 · The app (start here)'], ['AppProfile', '5b · App: a coach’s page'], ['AppLeaderboard', '5c · App: leaderboard'], ['AppChallenges', '5d · App: challenges'], ['AppCompare', '5e · App: compare'], ['AppCalendar', '5f · App: calendar'], ['AppDash', '5g · App, coach side: Today'], ['AppMyPage', '5h · App, coach side: Make it yours']];
phones.forEach(([name, title], i) => { boards[name + '.dc.html'] = { x: i * (PW + GAP), y, w: PW, h: PH, title, is_interactive: true }; order.push(name + '.dc.html'); });

const doc = { v: 3, createdOnFiles: { v: 1, at: '2026-12-04T15:07:04Z' }, title: 'Shape Coach Board mockups', launch: { view: 'canvas' }, pages: [], boards, order, notes, designSystems: [] };
writeFileSync(new URL('../project/canvas.json', import.meta.url), JSON.stringify(doc));
for (const k of order) console.log(k.padEnd(24), JSON.stringify(boards[k]).slice(0, 60));
console.log(JSON.stringify(notes));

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
let tall = row([['Flow', 2090, 'Start here · The flow: who sees what'], ['Join', 900, 'Sign-up 1 · Join free, the member'], ['Apply', 1010, 'Sign-up 2 · Apply to coach'], ['Login', 800, 'Sign-up 3 · Log in']]);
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
note('t6', 'The member’s own pages in the full trading treatment: her numbers on a ticker, the day as a book, one ticket to act on', 6000);
tall = row([['MyToday', 1190, '17 · Member: Today'], ['MyWorkouts', 1135, '18 · Member: Workouts'], ['MyNutrition', 1165, '19 · Member: Nutrition'], ['MyProgress', 990, '20 · Member: Progress'], ['MyTeam', 1135, '21 · Member: Team'], ['MyScore', 1140, '22 · Member: Score']]);
y += tall + ROWGAP + NOTE;
const phoneRow = (phones) => phones.forEach(([name, title], i) => { boards[name + '.dc.html'] = { x: i * (PW + GAP), y, w: PW, h: PH, title, is_interactive: true }; order.push(name + '.dc.html'); });
note('t3', 'The app, member: one phone you tap through, from first open, through their own tabs, to the Coaches tab', 6500);
phoneRow([['AppWelcome', 'M1 · App: first open'], ['AppJoin', 'M2 · App: create account'], ['AppQuestions', 'M3 · App: the first questions'], ['AppLogin', 'M4 · App: sign in'], ['AppHome', 'M5 · App: Home'], ['AppTrain', 'M6 · App: Train'], ['AppEat', 'M7 · App: Eat'], ['AppChat', 'M8 · App: Chat'], ['AppThread', 'M9 · App: Chat, a thread with Maya'], ['AppMe', 'M10 · App: Me'], ['Phone', '5 · The app: the Coaches tab'], ['AppProfile', '5b · App: a coach’s page'], ['AppLeaderboard', '5c · App: leaderboard'], ['AppChallenges', '5d · App: challenges'], ['AppCompare', '5e · App: compare'], ['AppCalendar', '5f · App: calendar']]);
y += PH + ROWGAP + NOTE;
note('t5', 'The app, coach: apply, Shape’s review, getting listed, then running it', 3680);
phoneRow([['AppCoachDoor', 'C1 · App: coach on Shape, what you would keep'], ['AppApply', 'C2 · App: apply to coach'], ['AppReview', 'C3 · App: application sent'], ['AppReady', 'C4 · App: getting listed'], ['AppDash', '5g · App, coach side: Today'], ['AppClients', 'C5 · App, coach side: Clients'], ['AppBusiness', 'C6 · App, coach side: Business'], ['AppMyPage', '5h · App, coach side: Make it yours']]);

const doc = { v: 3, createdOnFiles: { v: 1, at: '2026-12-04T15:07:04Z' }, title: 'Shape Coach Board mockups', launch: { view: 'canvas' }, pages: [], boards, order, notes, designSystems: [] };
writeFileSync(new URL('../project/canvas.json', import.meta.url), JSON.stringify(doc));
for (const k of order) console.log(k.padEnd(24), JSON.stringify(boards[k]).slice(0, 60));
console.log(JSON.stringify(notes));

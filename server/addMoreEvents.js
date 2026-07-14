require('dotenv').config();
const connectDatabase = require('./config/database'); const User = require('./models/User'); const Event = require('./models/Event');
async function run() { await connectDatabase(); const organizer = await User.findOne({ role: 'organizer' }); if (!organizer) throw new Error('Create an organizer first'); const now = Date.now(); const day = 86400000;
  const items = [
    ['AI for Everyone: Hands-on Lab','Understand practical generative AI through guided demos, prompt exercises and responsible-use discussions. No prior AI experience is required.','Technology','IIIT Hyderabad Campus','hybrid',7,149,90],
    ['Community Sunrise 5K Run','A friendly, inclusive morning run for every pace. Warm-up support, hydration points and a healthy breakfast are included.','Sports','Necklace Road, Hyderabad','offline',12,0,200],
    ['Career Confidence Bootcamp','Build a stronger resume, practice interviews and learn how to communicate your strengths with working professionals.','Education','Banjara Hills Community Hall','offline',18,299,70],
    ['Small Business Growth Clinic','A focused clinic for local founders covering pricing, customer discovery, digital presence and sustainable growth planning.','Business','T-Hub, Hyderabad','offline',25,499,60],
    ['Open Mic: Stories of Our City','An evening of poetry, music and storytelling celebrating voices from across the city. New performers are welcome.','Arts & Culture','Lamakaan, Hyderabad','offline',31,0,120],
    ['Women in Tech Community Mixer','Meet engineers, product leaders, students and founders through structured introductions and relaxed networking.','Networking','HITEC City, Hyderabad','hybrid',36,199,100],
  ];
  let added = 0; for (const [title,description,category,location,mode,offset,price,capacity] of items) { if (await Event.exists({ title })) continue; const start = new Date(now + offset*day); await Event.create({ title,description,category,organizer:organizer._id,location,mode,startDate:start,endDate:new Date(start.getTime()+3*3600000),registrationDeadline:new Date(start.getTime()-day),capacity,eventType:price?'paid':'free',price,status:'published' }); added++; }
  await Event.updateMany({ title: { $in: ['Community Sunrise 5K Run','Open Mic: Stories of Our City','Women in Tech Community Mixer'] } }, { allowGroupRegistration: true, maxGroupSize: 8 });
  console.log(`Additional events added: ${added}`); process.exit(0); }
run().catch((error) => { console.error(error); process.exit(1); });

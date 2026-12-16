/* Sample data, shaped like Shopify objects/metaobjects so the theme build maps 1:1.
   Anything not supplied by the client is a placeholder, marked sample:true or [[LIKE THIS]]. */
window.BD = {
  store:{ phone:'(208) 816-8396', rating:4.67, reviews:622, shipThreshold:75, guarantee:30,
          address:'[[GYM ADDRESS]]', hours:[['Mon–Fri','[[HH:MM]] – [[HH:MM]]'],['Sat','[[HH:MM]] – [[HH:MM]]'],['Sun','[[HH:MM]] – [[HH:MM]]']],
          dealEnds:new Date(Date.now()+ (2*86400+5*3600)*1000).toISOString() },
  goals:[
    {id:'muscle',  name:'Build Muscle',    img:'goal-build-muscle',   blurb:'Protein, creatine, gainers.'},
    {id:'cut',     name:'Cut & Shred',     img:'goal-cut-shred',      blurb:'Lean protein and BCAAs.'},
    {id:'strength',name:'Strength & Power',img:'goal-strength-power', blurb:'Pre-workout and creatine.'},
    {id:'recovery',name:'Recovery',        img:'goal-recovery',       blurb:'Amino acids and sleep support.'},
    {id:'womens',  name:"Women's",         img:'goal-womens',         blurb:'Built around how women train.'}
  ],
  categories:['Protein','Pre-Workout','Creatine','BCAAs','Mass Gainers','Apparel & Accessories'],
  products:[
    {id:1,slug:'whey-protein-isolate',name:'Whey Protein Isolate',brand:"Big Dan's",cat:'Protein',goals:['muscle','cut','womens'],price:54.99,was:null,badge:'Best Seller',rating:4.8,img:'tub-whey-isolate',img2:'reel-scoop-tub',
      benefit:'25g of protein per scoop. Zero sugar.',stats:['25g protein','5.5g BCAA','0g sugar'],flavors:['Chocolate','Vanilla','Cookies & Cream'],sizes:[['2 lb',0],['5 lb',32]],
      how:'Mix one scoop with 8–10 oz of cold water or milk. Use after training or between meals.',trainer:'marcus'},
    {id:2,slug:'pre-workout',name:'Pre-Workout',brand:"Big Dan's",cat:'Pre-Workout',goals:['strength','muscle'],price:39.99,was:null,badge:'New',rating:4.6,img:'tub-pre-workout',img2:'goal-strength-power',
      benefit:'Clean energy and focus for heavy sessions.',stats:['300mg caffeine','6g citrulline','3.2g beta-alanine'],flavors:['Sour Candy','Fruit Punch','Blue Raspberry'],sizes:[['30 servings',0]],
      how:'Mix one scoop with 8 oz of water 20 minutes before training. Assess tolerance with half a scoop.',trainer:'walt'},
    {id:3,slug:'creatine-monohydrate',name:'Creatine Monohydrate',brand:"Big Dan's",cat:'Creatine',goals:['strength','muscle'],price:29.99,was:null,badge:null,rating:4.9,img:'tub-creatine',img2:'goal-build-muscle',
      benefit:'The most studied supplement for strength.',stats:['5g per serving','Unflavored','60 servings'],flavors:['Unflavored'],sizes:[['300 g',0],['600 g',22]],
      how:'Take 5 g daily with water. Timing is flexible. Consistency matters most.',trainer:'jake'},
    {id:4,slug:'bcaa-2-1-1',name:'BCAA 2:1:1',brand:"Big Dan's",cat:'BCAAs',goals:['recovery','cut'],price:32.99,was:39.99,badge:'-18%',rating:4.7,img:'tub-bcaa',img2:'goal-recovery',
      benefit:'8g of BCAAs for training and recovery.',stats:['8g BCAA','0g sugar','Zero calories'],flavors:['Fruit Punch','Watermelon','Lemon Lime'],sizes:[['30 servings',0]],
      how:'Mix one scoop with 12 oz of water during training.',trainer:'elena'},
    {id:5,slug:'mass-gainer',name:'Mass Gainer',brand:"Big Dan's",cat:'Mass Gainers',goals:['muscle'],price:64.99,was:null,badge:null,rating:4.5,img:'tub-mass-gainer',img2:'goal-build-muscle',
      benefit:'Calories and protein for hard gainers.',stats:['1,250 calories','50g protein','Complex carbs'],flavors:['Chocolate','Vanilla'],sizes:[['6 lb',0],['12 lb',38]],
      how:'Blend one serving with whole milk. Take between meals or after training.',trainer:'marcus'},
    {id:6,slug:'steel-shaker',name:"Big Dan's Shaker",brand:"Big Dan's",cat:'Apparel & Accessories',goals:['muscle','cut','recovery'],price:14.99,was:null,badge:null,rating:4.8,img:'shaker-black',img2:'reel-shake-mixing',
      benefit:'700 ml, leak-proof, built to be dropped.',stats:['700 ml','Leak-proof lid','Wire whisk'],flavors:['Black'],sizes:[['700 ml',0]],
      how:'Add liquid first, then powder. Shake for 15 seconds. Hand wash.',trainer:null},
    {id:7,slug:'monster-superdrol-stack',name:'Monster + Superdrol Stack',brand:'Hi-Tech Pharmaceuticals',cat:'Muscle Builders',goals:['muscle','strength'],price:189.99,was:null,badge:null,rating:4.4,img:'stack-monster-superdrol',img2:'stack-monster-superdrol',restricted:true,
      benefit:'10-week stack with a free PCT.',stats:['10 weeks','PCT included','21+ only'],flavors:['Capsule'],sizes:[['Full cycle',0]],how:'Follow label directions. Not for use by anyone under 21.',trainer:null},
    {id:8,slug:'19-nor-metha-quad-stack',name:'19-Nor Metha-Quad Stack',brand:'Blackstone Labs',cat:'Muscle Builders',goals:['muscle'],price:229.99,was:null,badge:null,rating:4.3,img:'stack-19nor-metha-quad',img2:'stack-19nor-metha-quad',restricted:true,
      benefit:'3-month cycle with a free PCT.',stats:['3 months','PCT included','21+ only'],flavors:['Capsule'],sizes:[['3-month kit',0]],how:'Follow label directions. Not for use by anyone under 21.',trainer:null},
    {id:9,slug:'sustanon-deca-stack',name:'Sustanon + Deca Stack',brand:'Hi-Tech Pharmaceuticals',cat:'Muscle Builders',goals:['muscle','strength'],price:169.99,was:null,badge:null,rating:4.4,img:'stack-sust-deca',img2:'stack-sust-deca',restricted:true,
      benefit:'3-month stack with a free PCT.',stats:['3 months','PCT included','21+ only'],flavors:['Capsule'],sizes:[['3-month kit',0]],how:'Follow label directions. Not for use by anyone under 21.',trainer:null}
  ],
  trainers:[
    {slug:'marcus',name:'Marcus',img:'trainer-strength-coach-m',specs:['Strength','Hypertrophy'],years:15,certs:['[[CERTIFICATION]]','[[CERTIFICATION]]'],quote:'[[TRAINER QUOTE]]',bio:'[[TRAINER BIO: 2–3 sentences about background, training style and who they coach best.]]',rec:['whey-protein-isolate','mass-gainer','creatine-monohydrate'],classes:['Strength Basics','Barbell Club']},
    {slug:'elena',name:'Elena',img:'trainer-fatloss-coach-f',specs:['Fat Loss',"Women's"],years:9,certs:['[[CERTIFICATION]]'],quote:'[[TRAINER QUOTE]]',bio:'[[TRAINER BIO]]',rec:['bcaa-2-1-1','whey-protein-isolate','steel-shaker'],classes:['Conditioning','HIIT 45']},
    {slug:'darius',name:'Darius',img:'trainer-contest-prep-m',specs:['Contest Prep','Hypertrophy'],years:12,certs:['[[CERTIFICATION]]','[[CERTIFICATION]]'],quote:'[[TRAINER QUOTE]]',bio:'[[TRAINER BIO]]',rec:['pre-workout','creatine-monohydrate','whey-protein-isolate'],classes:['Posing Practice','Hypertrophy Lab']},
    {slug:'imani',name:'Imani',img:'trainer-womens-strength-f',specs:["Women's",'Strength'],years:7,certs:['[[CERTIFICATION]]'],quote:'[[TRAINER QUOTE]]',bio:'[[TRAINER BIO]]',rec:['whey-protein-isolate','bcaa-2-1-1','steel-shaker'],classes:['Strength Basics','Glute Lab']},
    {slug:'noah',name:'Noah',img:'trainer-nutrition-m',specs:['Nutrition','Fat Loss'],years:10,certs:['[[CERTIFICATION]]'],quote:'[[TRAINER QUOTE]]',bio:'[[TRAINER BIO]]',rec:['whey-protein-isolate','bcaa-2-1-1','creatine-monohydrate'],classes:['Nutrition Workshop']},
    {slug:'walt',name:'Walt',img:'trainer-powerlifting-m',specs:['Strength'],years:25,certs:['[[CERTIFICATION]]','[[CERTIFICATION]]'],quote:'[[TRAINER QUOTE]]',bio:'[[TRAINER BIO]]',rec:['pre-workout','creatine-monohydrate','mass-gainer'],classes:['Barbell Club','Deadlift Day']},
    {slug:'jake',name:'Jake',img:'trainer-hypertrophy-m-alt',specs:['Hypertrophy'],years:8,certs:['[[CERTIFICATION]]'],quote:'[[TRAINER QUOTE]]',bio:'[[TRAINER BIO]]',rec:['creatine-monohydrate','whey-protein-isolate','pre-workout'],classes:['Hypertrophy Lab']}
  ],
  specialties:['Hypertrophy','Strength','Fat Loss',"Women's",'Contest Prep','Nutrition'],
  classes:[ /* class_session metaobject */
    {title:'Strength Basics',type:'Strength',trainer:'marcus',day:'Mon',time:'06:00',dur:60,level:'Beginner',spots:12},
    {title:'HIIT 45',type:'Conditioning',trainer:'elena',day:'Mon',time:'12:00',dur:45,level:'All levels',spots:16},
    {title:'Barbell Club',type:'Strength',trainer:'walt',day:'Mon',time:'18:00',dur:75,level:'Intermediate',spots:10},
    {title:'Hypertrophy Lab',type:'Hypertrophy',trainer:'jake',day:'Tue',time:'06:00',dur:60,level:'Intermediate',spots:12},
    {title:'Glute Lab',type:'Strength',trainer:'imani',day:'Tue',time:'17:30',dur:60,level:'All levels',spots:14},
    {title:'Nutrition Workshop',type:'Nutrition',trainer:'noah',day:'Tue',time:'19:00',dur:45,level:'All levels',spots:25},
    {title:'Conditioning',type:'Conditioning',trainer:'elena',day:'Wed',time:'12:00',dur:45,level:'All levels',spots:16},
    {title:'Posing Practice',type:'Contest Prep',trainer:'darius',day:'Wed',time:'19:00',dur:60,level:'Advanced',spots:8},
    {title:'Strength Basics',type:'Strength',trainer:'imani',day:'Thu',time:'06:00',dur:60,level:'Beginner',spots:12},
    {title:'Deadlift Day',type:'Strength',trainer:'walt',day:'Thu',time:'18:00',dur:75,level:'Intermediate',spots:10},
    {title:'HIIT 45',type:'Conditioning',trainer:'elena',day:'Fri',time:'12:00',dur:45,level:'All levels',spots:16},
    {title:'Hypertrophy Lab',type:'Hypertrophy',trainer:'darius',day:'Fri',time:'17:30',dur:60,level:'Intermediate',spots:12},
    {title:'Open Barbell',type:'Strength',trainer:'marcus',day:'Sat',time:'09:00',dur:90,level:'All levels',spots:14},
    {title:'Mobility & Recovery',type:'Recovery',trainer:'noah',day:'Sun',time:'10:00',dur:45,level:'All levels',spots:20}
  ],
  reviews:[ /* [[SAMPLE REVIEW]]: real reviews come from the reviews app */
    {stars:5,text:'[[SAMPLE REVIEW]] Short, specific review text about the product goes here.',who:'[[NAME]]',prod:'Whey Protein Isolate'},
    {stars:5,text:'[[SAMPLE REVIEW]] A longer sample review so the masonry grid shows different heights. It mentions mixability, taste and how the buyer uses it each day around training.',who:'[[NAME]]',prod:'Creatine Monohydrate'},
    {stars:4,text:'[[SAMPLE REVIEW]] Mid-length sample text for layout.',who:'[[NAME]]',prod:'Pre-Workout'},
    {stars:5,text:'[[SAMPLE REVIEW]] Another sample review. Replace with real, verified-buyer content from the reviews app.',who:'[[NAME]]',prod:'BCAA 2:1:1'},
    {stars:5,text:'[[SAMPLE REVIEW]] Sample text.',who:'[[NAME]]',prod:'Mass Gainer'},
    {stars:4,text:'[[SAMPLE REVIEW]] A third long-ish sample review used to balance the columns of the masonry layout across breakpoints.',who:'[[NAME]]',prod:'Whey Protein Isolate'}
  ],
  articles:[
    {slug:'article.html?a=label',id:'label',cat:'Supplements',title:'How to read a supplement label',min:6,img:'article-protein-powder',ex:'Serving sizes, proprietary blends and what the numbers actually mean.'},
    {slug:'article.html?a=sleep',id:'sleep',cat:'Recovery',title:'Sleep is part of the program',min:5,img:'article-sleep-recovery',ex:'Why recovery decides how much of your training sticks.'},
    {slug:'article.html?a=log',id:'log',cat:'Training',title:'Start a training log that you keep',min:4,img:'article-training-log',ex:'The simplest tracking method that works for real lifters.'}
  ],
  plans:[
    {id:'starter',name:'Starter',m:39,desc:'Gym floor access.',feat:['Open gym hours','Locker room','1 intro session']},
    {id:'pro',name:'Pro',m:59,desc:'Gym plus classes.',feat:['Everything in Starter','Unlimited classes','Member pricing on supplements'],hot:true},
    {id:'elite',name:'Elite',m:89,desc:'Gym, classes and coaching.',feat:['Everything in Pro','2 coaching sessions a month','Custom nutrition plan']}
  ],
  reels:['reel-coach-squat-rack','reel-shake-mixing','reel-curls-mirror','reel-scoop-tub']
};

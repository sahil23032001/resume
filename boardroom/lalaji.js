// The Lalaji season: more meetings from a family company with a very difficult founder.
// Words only. The rules turn each one into a playable meeting, the same way they do for AI stories.
(() => {
  const D = window.BoardroomData, R = window.BoardroomRules;
  const l = (who, text, act) => ({ who, text, act });
  const t = (say, note) => ({ say, note });
  const e = (title, text, react_who, react, act) => ({ title, text, react_who, react, act });
  const o = (label, after, stat_number, stat_label) => ({ label, after, stat_number, stat_label });

  const SEASON = [
    {
      id: 'laddu', title: 'Ten out of ten, zero percent', invite: 'It is appraisal day. Your best engineer got full marks, and a box of laddus instead of a raise.', board: 'Raise = laddu?',
      opening: [
        l('kabir', 'Lalaji has approved the raises. This year they are round, yellow and made of besan.', 'sip'),
        l('arjun', 'Neha built half the product. She got ten out of ten and six laddus.', 'slam'),
        l('maya', 'Give her a title! "Senior Vice President". It costs nothing. We have nine already.', 'stand'),
        l('meera', 'We have twenty-two staff and nine vice presidents. The office boy reports to three of them.', 'facepalm'),
        l('riya', 'She has stopped decorating her desk. That is how it starts.', 'point'),
        l('kabir', 'He says money makes people greedy. He said it from the new car. What do we do?', 'shrug'),
      ],
      truths: {
        maya: t('Neha runs the demo for our three biggest clients. If she leaves, I am holding a clicker and praying.', 'Neha is the reason three clients stay.'),
        arjun: t('She has an offer. Forty percent more. She told me she would stay for half of that and one free weekend.', 'Neha would stay for half the rival offer.'),
        kabir: t('Lalaji will never sign a raise. But he signs "client insurance" without reading it. He loves insurance.', 'Lalaji pays to protect clients, not for raises.'),
        riya: t('I asked her what she wants. She said: "I want one Sunday when my phone does not say Lalaji."', 'She wants Sundays back as much as money.'),
        meera: t('We spent ₹14 lakh hiring people to replace the last two who left. It is filed under "miscellaneous".', 'Replacing two people cost ₹14 lakh.'),
      },
      evidence: [
        e('What the last two exits cost', 'Hiring, training and two late projects came to ₹14 lakh. The raises they had asked for came to ₹3 lakh.', 'kabir', 'We saved three to spend fourteen. That is not even greed. That is a hobby.', 'facepalm'),
        e('Which clients ask for Neha by name', 'Three clients, worth 46% of revenue. One has saved her number as "The Company".', 'maya', 'I am saved as "Do Not Pick Up". I have seen it.', 'shrug'),
        e('Weekend calls from one number', 'Thirty-one calls to Neha last month, all on Sundays. Nine of them were about his printer.', 'meera', 'It was not plugged in. Nine calls.', 'slam'),
        e('A LinkedIn post: "People don\'t leave for money"', 'It has 12,000 likes. The author sells a course for ₹49,999.', 'arjun', 'Then he can give us the course for free.', 'point'),
      ],
      options: {
        popular: o('Make her Senior Vice President and take a team photo', 'She thanked everyone, put "Senior Vice President" on her CV and used it to get an even better offer.', '10', 'vice presidents, 21 staff'),
        careful: o('Ask for a proper pay review for everyone next quarter', 'A committee was formed. Lalaji is on it. It has met once, to choose the biscuits.', '1', 'meeting, very good biscuits'),
        best: o('Pitch it as client insurance: a retention bonus and phone-free Sundays for Neha', 'Lalaji signed in four seconds and asked for the same insurance on his car. Neha stayed. Her plant is back on the desk.', '46%', 'of revenue kept, for half a raise'),
        shortcut: o('Tell the rival company that she is difficult to work with', 'They called her for her side of it. She told them everything. They hired Arjun as well.', '2', 'resignations before lunch'),
      },
      key: { who: 'kabir', with: 'Because Kabir had told you what Lalaji signs without a fight, you never had to say the word "raise".', without: 'You nearly called it a raise in the first line. Kabir knew the magic word all along, and nobody asked him.' },
      twist: { visitor: 'cake', board: 'LADDU = LOVE', text: 'A second box of laddus arrives. It has a note: "For your loyalty. Please return the box."', who: 'riya', say: 'He has counted the laddus. There is a number on the lid.' },
    },
    {
      id: 'chintu', title: 'Chintu, Head of AI', invite: 'Lalaji\'s nephew watched one video and now runs AI. He wants to replace the support team by Monday.', board: 'Meet Chintu',
      opening: [
        l('kabir', 'My cousin Chintu is now Head of AI. Until Tuesday he was Head of Parking.', 'sip'),
        l('maya', 'He has a demo! The bot answers in one second!', 'stand'),
        l('riya', 'It told a lady with a broken fridge to "manifest coldness".', 'facepalm'),
        l('arjun', 'He asked me for the AI password. I said there is no AI password. He has reported me.', 'shrug'),
        l('meera', 'Eleven people work in support. They have seen the bot. They are bringing boxes.', 'point'),
        l('kabir', 'Lalaji has told the whole family. The whole family, team. We need an answer by Monday.', 'slam'),
      ],
      truths: {
        maya: t('Half our support calls are one question: "Where is my order?" I have never said it, because it is my page that hides it.', 'Half the calls ask "Where is my order?"'),
        arjun: t('To be fair to him, the bot is perfect at order tracking. It only goes mad when people have feelings.', 'The bot is good at order tracking only.'),
        kabir: t('Lalaji does not care about AI. He cares that Chintu has something to say at weddings. A small win is enough.', 'Lalaji just needs one win for Chintu.'),
        riya: t('Chintu told me he is terrified. He googled "how to be Head of AI" on the office projector. We all watched.', 'Chintu is scared and would accept help.'),
        meera: t('The bot promised one customer a refund, a new fridge and an apology from Lalaji. In writing.', 'The bot makes promises we must keep.'),
      },
      evidence: [
        e('What customers actually call about', '52% ask where their order is. 31% want a refund. 17% are upset and want a person.', 'maya', 'So half of them want one line of text. I feel slightly attacked.', 'shrug'),
        e('Ten chats with Chintu\'s bot', 'Order questions: five out of five right. Everything else: one out of five. It ended one chat with "Namaste, loser".', 'riya', 'It learned that from the office group.', 'facepalm'),
        e('The fridge promise', 'One made-up refund cost ₹38,000. The bot handled forty chats that day.', 'kabir', 'Forty? Turn it off. No. Chintu is watching. Turn it off slowly.', 'slam'),
        e('Chintu\'s certificate', 'It says "AI Master (Gold)". The course lasted eleven minutes. His name is spelled wrong.', 'arjun', 'He has framed it. He framed it on my desk.', 'point'),
      ],
      options: {
        popular: o('Launch the bot for everything on Monday', 'By Wednesday it had promised nine fridges. Support came back with their boxes, and a new hourly rate.', '9', 'fridges we now owe people'),
        careful: o('Keep the support team and send Chintu on a course', 'Support was safe. Chintu came back with a second certificate and a drone.', '0', 'problems solved, 1 drone'),
        best: o('Let the bot answer "Where is my order?" and send everything else to people', 'Calls fell by half. Chintu runs order tracking, and he is good at it. He told eleven aunties.', '52%', 'fewer calls, all 11 people kept'),
        shortcut: o('Have the support team secretly pretend to be the bot', 'Customers loved it. Lalaji asked why the AI needed a lunch break.', '11', 'humans doing an AI voice'),
      },
      key: { who: 'riya', with: 'Because Riya had told you Chintu was frightened and not arrogant, you offered him a small job he could win.', without: 'Chintu fought you for two weeks because he thought you wanted him gone. Riya knew he was only scared.' },
      twist: { visitor: 'robot', board: 'I AM MANAGER', text: 'Chintu\'s bot rolls in, says it has been promoted, and asks for Arjun\'s chair.', who: 'arjun', say: 'It has been here an hour and it is already senior to me.' },
    },
    {
      id: 'leave', title: 'Leave refused: own wedding', invite: 'Your only payments engineer is getting married on launch day. Lalaji has suggested he attend by video call.', board: 'Wedding or app?',
      opening: [
        l('kabir', 'Rohit asked for two days off. Reason: his wedding. Lalaji wrote "Which is more important?" and meant it.', 'sip'),
        l('riya', 'He offered to let him do the ceremony from the meeting room. We have a plant.', 'facepalm'),
        l('maya', 'The launch is printed on four hundred balloons! Can he not marry on the Thursday?', 'stand'),
        l('arjun', 'His mother booked that hall in 2024. I am more scared of her than of the launch.', 'shrug'),
        l('meera', 'Two hundred guests, one priest, and our entire payment system. All depending on one man.', 'point'),
        l('kabir', 'Lalaji missed his own engagement for a stock count. He tells it as a love story. Decide.', 'slam'),
      ],
      truths: {
        maya: t('The date is only on the balloons. No customer knows it. I just like the balloons.', 'No customer has been told the launch date.'),
        arjun: t('Payments only break if we change them that week. If we freeze the code on Wednesday, nobody needs Rohit at all.', 'Freeze the code early and Rohit isn\'t needed.'),
        kabir: t('Auntie told me Lalaji still says sorry for that engagement. Every year. He is not cruel. He never saw another way.', 'Lalaji regrets missing his own engagement.'),
        riya: t('Rohit has written his resignation. It is in his drafts, under the seating plan.', 'Rohit has a resignation ready.'),
        meera: t('Rohit is the only person with the payment keys. If he had gone on a normal holiday, we would have had the same crisis.', 'The real risk: one man holds all the keys.'),
      },
      evidence: [
        e('What broke in the last five launches', 'All five problems came from changes made in the final 48 hours. None came from someone being away.', 'arjun', 'So the danger is not the wedding. It is us, on a Thursday night, being clever.', 'facepalm'),
        e('Who can fix payments', 'One name: Rohit. The backup is also Rohit, with a different email address.', 'meera', 'I have asked for a second person since March. I was told to be positive.', 'slam'),
        e('The seating plan', 'Lalaji is at table one, next to the groom\'s mother. She has some questions for him.', 'kabir', 'Table one? With her? He will approve anything before Saturday.', 'point'),
        e('A film about a genius who never took a day off', 'It is two hours long. He dies in it.', 'riya', 'Did he watch the ending? Did anybody watch the ending?', 'shrug'),
      ],
      options: {
        popular: o('Ask Rohit to keep his laptop open during the ceremony', 'He fixed a bug during the vows. His mother closed the laptop with her foot. He resigned from table one.', '1', 'laptop, blessed and broken'),
        careful: o('Move the launch by two weeks', 'Rohit had a lovely wedding. The next launch clashed with the honeymoon. Nobody had learned the keys.', '400', 'balloons with the wrong date'),
        best: o('Freeze changes on Wednesday, train a second person, and give Rohit the full week', 'The launch was so quiet that Lalaji thought it had failed. He danced at the wedding. There is a video.', '0', 'calls to the groom'),
        shortcut: o('Hire a freelancer for two days and give him all the keys', 'He was very good. So good that he still has the keys.', '1', 'stranger who can move our money'),
      },
      key: { who: 'arjun', with: 'Because Arjun had told you that calm code doesn\'t need a hero, you planned a boring launch on purpose.', without: 'Everyone worked through Friday night on changes that could have waited. Arjun knew a freeze would do it. Nobody asked.' },
      twist: { visitor: 'boss', board: 'LOVE CAN WAIT', text: 'Lalaji walks across the table with a wedding gift. It is a phone charger. "So he is never offline."', who: 'meera', say: 'It has a company logo on it. And a return date.' },
    },
    {
      id: 'whatsapp', title: '212 messages before breakfast', invite: 'Lalaji runs the company by voice note. One of them just set every price to ₹1.', board: 'Who said ₹1?',
      opening: [
        l('kabir', 'At 4:12 am Lalaji sent a voice note. It is eleven minutes long. There is a pressure cooker in it.', 'sip'),
        l('arjun', 'At minute seven he says "one rupee". So a very tired person made everything one rupee.', 'facepalm'),
        l('maya', 'We have never sold so much! We are number one! We are also finished.', 'stand'),
        l('meera', 'Nine hundred orders at one rupee. I have done the sum. I did it twice, for the pain.', 'slam'),
        l('riya', 'The group is called "Family Only Work". It has my dentist in it.', 'point'),
        l('kabir', 'He wants to know who is responsible. I would like it not to be a member of my family.', 'shrug'),
      ],
      truths: {
        maya: t('I also act on the voice notes at 4 am. If I wait, he sends a sad emoji to my mother.', 'People obey at 4 am because they\'re scared to wait.'),
        arjun: t('Anyone can change a price. No check, no second person, no undo button. I built it in a week, for Diwali.', 'Prices change with no check and no undo.'),
        kabir: t('I played it slowly. He says: "Do NOT make it one rupee, like that fool did." The cooker whistled over the "not".', 'Lalaji actually said NOT to do it.'),
        riya: t('He sends them at 4 am because he can\'t sleep. He told me he forgets his ideas by morning. He just wants them kept.', 'He sends notes so he won\'t forget ideas.'),
        meera: t('This is the fourth time since June. The other three were small, so we all agreed not to mention them.', 'It has happened four times since June.'),
      },
      evidence: [
        e('The voice note, written down', 'At 7:04: "Do [whistle] make it one rupee like that fool did." The whistle lasts one second.', 'kabir', 'A one-second whistle has cost us a year\'s rent.', 'facepalm'),
        e('Where decisions are made', 'Of the last forty decisions, thirty-four live in chat. Nobody can find nineteen of them.', 'riya', 'I found one under a good morning flower.', 'shrug'),
        e('Four price mistakes since June', 'All four started with a chat message. All four were done by one person, alone, before 7 am.', 'meera', 'It is not a person. It is a time of day.', 'slam'),
        e('Lalaji\'s idea: number the voice notes', 'He has already sent the new rule. It is voice note number one. It lasts nineteen minutes.', 'arjun', 'At minute twelve he orders a sofa. Do we buy the sofa?', 'point'),
      ],
      options: {
        popular: o('Find out who changed the price and cut their salary', 'He resigned. On his last morning Lalaji sent a voice note about discounts. Nobody dared to open it.', '₹1', 'price of trust, apparently'),
        careful: o('Ban work messages on WhatsApp', 'Everyone agreed, on WhatsApp. The new group is called "Not Work". It has 340 messages.', '2', 'groups where there was one'),
        best: o('Send his notes to an ideas list, and make every price change need two people after 9 am', 'Lalaji loves the list. It holds 611 ideas and one of them is good. No price has moved before breakfast since.', '0', 'price mistakes since'),
        shortcut: o('Use AI to act on the voice notes automatically', 'It bought the sofa. It bought the pressure cooker. It then offered the dentist a job.', '14', 'sofas, delivered'),
      },
      key: { who: 'riya', with: 'Because Riya had told you he was only afraid of forgetting, you gave his ideas a home and took away their power.', without: 'You fixed the prices, but the 4 am messages kept coming. Riya knew he just wanted his ideas kept somewhere.' },
      twist: { visitor: 'pigeon', board: '1 NEW VOICE NOTE', text: 'A pigeon walks in with a phone tied to its leg. It is voice note number two.', who: 'arjun', say: 'I put mine on silent, so he found another way.' },
    },
    {
      id: 'jijaji', title: 'The brother-in-law discount', invite: 'Lalaji wants to buy software from his brother-in-law. It costs four times more and does not turn on.', board: 'Family rate?',
      opening: [
        l('kabir', 'Uncle\'s brother-in-law sells software. He is giving us the family rate. It is four times the normal rate.', 'sip'),
        l('meera', 'The invoice is handwritten. It says "Software, big size".', 'slam'),
        l('arjun', 'I asked for a trial. He sent me a photo of a computer.', 'facepalm'),
        l('maya', 'Just sign! Lalaji is happy, the family is happy, and I go home at six!', 'stand'),
        l('riya', 'Our stock team needs something by the first. They are counting on paper. And one wall.', 'point'),
        l('kabir', 'If we say no, there is a dinner. You do not know these dinners. Decide.', 'shrug'),
      ],
      truths: {
        maya: t('I told the brother-in-law it was already approved. He has ordered a sign. It lights up.', 'He believes the deal is already done.'),
        arjun: t('His real business is installing things. Cables, screens, printers. He is brilliant at it. He just thinks software pays more.', 'He is excellent at hardware and installation.'),
        kabir: t('Lalaji owes him. He lent us money in 2009, when nobody else would. This is not a purchase. It is a thank you.', 'Lalaji is repaying an old kindness.'),
        riya: t('The stock team only needs three screens: what came in, what went out, what is left. They drew it for me on the wall.', 'The stock team needs only three screens.'),
        meera: t('The auditors come in March. A handwritten invoice to a relative for ₹40 lakh is how films start.', 'Auditors will question this in March.'),
      },
      evidence: [
        e('Three quotes, side by side', 'Two known products cost ₹9 lakh and ₹11 lakh, with a free month. The family rate is ₹40 lakh, with a calendar.', 'kabir', 'It is a nice calendar. It is not a thirty-one lakh calendar.', 'facepalm'),
        e('The drawing on the wall', 'Three boxes and some arrows. The stock team says this would save them eleven hours a week.', 'riya', 'They signed it. It is the clearest document in this company.', 'point'),
        e('Who fitted our second office', 'The brother-in-law did, in four days, under budget. Nothing has broken since 2019.', 'meera', 'That was him? That is the only invoice I have ever enjoyed.', 'stand'),
        e('A photo of him with a famous actor', 'The actor is looking at something else. It may be a cardboard cut-out.', 'arjun', 'The actor has a fold down the middle.', 'shrug'),
      ],
      options: {
        popular: o('Sign it. Family is family', 'The software arrived on a pen drive. The pen drive was empty. The dinner was lovely.', '₹40 lakh', 'for a pen drive and a calendar'),
        careful: o('Refuse, and run a formal tender', 'The process was perfect and took five months. The stock team ran out of wall.', '5 months', 'and a very quiet dinner'),
        best: o('Buy the ₹9 lakh product and give him the real job of installing it everywhere', 'He finished in six days and cried a little. Lalaji told the whole dinner it was his idea.', '₹27 lakh', 'saved, and still invited to dinner'),
        shortcut: o('Say yes, then lose the paperwork until everyone forgets', 'He did not forget. The sign arrived. It is above your desk, and it lights up.', '1', 'sign you can see from the road'),
      },
      key: { who: 'kabir', with: 'Because Kabir had told you about the loan in 2009, you found a way to say thank you that the auditors would like.', without: 'You thought it was greed, and you said so at the dinner. Kabir could have told you it was gratitude.' },
      twist: { visitor: 'boss', board: 'FAMILY FIRST', text: 'Lalaji strides across the table with a pen already open. "Sign here. Read it later."', who: 'meera', say: 'The paper is blank. He has asked us to sign a blank paper.' },
    },
    {
      id: 'copy', title: 'Make this, but by evening', invite: 'Lalaji saw a rival\'s app on a flight. He wants the same one, better and cheaper, by evening.', board: 'Same to same',
      opening: [
        l('kabir', 'Lalaji sat next to a man using an app. He took a photo of the man\'s screen. This is the project brief.', 'sip'),
        l('riya', 'It is mostly thumb. I can design the thumb.', 'facepalm'),
        l('arjun', 'That app has two hundred engineers. We have six, and one of them is Chintu.', 'slam'),
        l('maya', 'We copy the home screen, change blue to green, launch tonight. Who will know?', 'stand'),
        l('meera', 'They will. They have a legal floor. Not a team. A floor.', 'point'),
        l('kabir', 'He has already told people it is ready. He told them on the plane, during landing.', 'shrug'),
      ],
      truths: {
        maya: t('I asked five customers what they like about that app. All five said: "It reminds me to reorder." Not one mentioned the design.', 'Customers love one thing: reorder reminders.'),
        arjun: t('Reminders we could do by Friday. We already know when people run out. We have never told them.', 'Reminders could be ready by Friday.'),
        kabir: t('He was not looking at the app. The man said "I don\'t have to remember anything now". That is what Lalaji fell in love with.', 'Lalaji fell for "nothing to remember".'),
        riya: t('Our customers are shopkeepers. They use the phone with one hand, while shouting. That app needs two hands and silence.', 'Our users have one free hand and no quiet.'),
        meera: t('Their design is registered. A company in Indore copied the buttons and paid ₹22 lakh. For buttons.', 'Copying their design could cost ₹22 lakh.'),
      },
      evidence: [
        e('What shopkeepers forget to reorder', 'Six in ten run out of something every week. They lose about ₹3,000 each time.', 'maya', 'So we sell memory. I can sell memory. I forget things all the time!', 'stand'),
        e('Our app, filmed in a real shop', 'He opens it with his thumb, serves two people, drops it in the rice, and gives up.', 'riya', 'That is our user. That is also our rice.', 'point'),
        e('A letter from their lawyers to somebody else', 'It is eleven pages long. The word "thumb" appears twice.', 'kabir', 'Eleven pages? Mine was only four. I mean, I have heard they are usually four.', 'facepalm'),
        e('The rival\'s award for Best Gradient', 'They have won it twice. There was one entry each year.', 'arjun', 'We could win Best Rectangle. We have so many.', 'shrug'),
      ],
      options: {
        popular: o('Copy the home screen tonight and make it green', 'It was live for nine hours. The letter was eleven pages. Lalaji asked if we could copy the letter.', '9 hours', 'of being the same, but green'),
        careful: o('Study the market properly for three months', 'It is a beautiful report. Lalaji used it to stop a door from closing. The rival launched twice.', '84', 'pages, one very stable door'),
        best: o('Build only the reorder reminder, for one thumb, by Friday', 'Shopkeepers stopped running out of things. Lalaji showed it to a man on a plane. The man took a photo.', '6 in 10', 'shops now reorder on time'),
        shortcut: o('Show him the rival\'s app with our logo stuck on the phone', 'He loved it. He showed it to investors. The sticker fell off during the second slide.', '1', 'sticker between us and disaster'),
      },
      key: { who: 'maya', with: 'Because Maya had asked five real customers, you knew which one feature was worth having.', without: 'You guessed the right feature. Maya had five customers who could have told you, and nobody asked her.' },
      twist: { visitor: 'cat', board: 'SAME BUT BETTER', text: 'The office cat walks over the brief, sits on it, and gets the first approval of the day.', who: 'riya', say: 'She has improved it. You can no longer see the thumb.' },
    },
  ];

  const first = D.SCENARIOS.find((s) => s.id === 'lalaji'); if (first) first.season = 'lalaji';
  D.SCENARIOS.push(...SEASON.map((d) => ({ ...R.fromDraft(d), id: d.id, own: false, season: 'lalaji' })));
})();

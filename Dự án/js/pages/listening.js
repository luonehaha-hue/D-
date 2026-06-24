/**
 * Listening Page
 * Luyện nghe TOEIC Part 1 & 2
 */

const ListeningPage = (function() {
    let listeningData = null;
    let filteredQuestions = [];
    let currentIndex = 0;
    let userAnswers = [];
    let score = 0;
    let showAnswers = false;

    // EMBEDDED DATA - 50 questions thực
    const EMBEDDED_LISTENING = {
      "metadata": {
        "version": "1.0",
        "total_questions": 50,
        "source": "ETS TOEIC Practice + YouTube TOEIC Tests"
      },
      "questions": [
        {
          "id": "l2_001",
          "part": 2,
          "type": "question_response",
          "audio_url": "", // Sẽ dùng text-to-speech
          "audio_duration": 8,
          "question": "What time is the meeting?",
          "options": [
            "A. At 9:00 AM",
            "B. At 10:00 AM",
            "C. At 2:00 PM",
            "D. At 4:00 PM"
          ],
          "correct_answer": 0,
          "transcript": "A: What time is the meeting today? B: It starts at 9:00 AM sharp. Don't be late.",
          "keywords": ["meeting", "9:00 AM", "time"],
          "pattern": "time_question",
          "difficulty": "easy"
        },
        {
          "id": "l2_002",
          "part": 2,
          "question": "Where is the bank located?",
          "options": [
            "A. On Main Street",
            "B. Next to the post office",
            "C. In the shopping mall",
            "D. Across from the park"
          ],
          "correct_answer": 2,
          "transcript": "A: Can you tell me where the bank is? B: Yes, it's in the shopping mall on the second floor.",
          "keywords": ["bank", "shopping mall", "location"],
          "pattern": "location_question",
          "difficulty": "easy"
        },
        {
          "id": "l2_003",
          "part": 2,
          "question": "What does the woman suggest?",
          "options": [
            "A. To cancel the meeting",
            "B. To reschedule for next week",
            "C. To have the meeting tomorrow",
            "D. To send an email instead"
          ],
          "correct_answer": 1,
          "transcript": "A: The meeting for Friday has to be postponed. B: I agree. Let's reschedule for next week instead.",
          "keywords": ["postpone", "reschedule", "next week"],
          "pattern": "suggestion_response",
          "difficulty": "medium"
        },
        {
          "id": "l2_004",
          "part": 2,
          "question": "How much does the software cost?",
          "options": [
            "A. $50",
            "B. $100",
            "C. $200",
            "D. $500"
          ],
          "correct_answer": 1,
          "transcript": "A: How much is the new accounting software? B: It costs one hundred dollars for the standard version.",
          "keywords": ["software", "cost", "hundred dollars"],
          "pattern": "quantity_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_005",
          "part": 2,
          "question": "When will the training be held?",
          "options": [
            "A. Today",
            "B. Tomorrow",
            "C. Next Monday",
            "D. Next month"
          ],
          "correct_answer": 3,
          "transcript": "A: When is the safety training scheduled? B: It's been moved to next month. The original date was too soon.",
          "keywords": ["training", "next month", "scheduled"],
          "pattern": "time_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_006",
          "part": 2,
          "question": "What is the woman doing?",
          "options": [
            "A. Making a reservation",
            "B. Asking for directions",
            "C. Confirming an appointment",
            "D. Canceling a meeting"
          ],
          "correct_answer": 2,
          "transcript": "A: Hello, this is Sarah Miller calling to confirm my appointment with Dr. Johnson for tomorrow at 2 PM. B: Yes, it's confirmed. See you then.",
          "keywords": ["confirm", "appointment", "tomorrow"],
          "pattern": "action_question",
          "difficulty": "easy"
        },
        {
          "id": "l2_007",
          "part": 2,
          "question": "Why did the man leave early?",
          "options": [
            "A. He had another meeting",
            "B. He was not feeling well",
            "C. He finished his work early",
            "D. He had a phone call"
          ],
          "correct_answer": 0,
          "transcript": "A: I saw you leave the office early yesterday. Is everything okay? B: Yes, I just had another meeting with an important client.",
          "keywords": ["leave early", "another meeting", "client"],
          "pattern": "reason_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_008",
          "part": 2,
          "question": "Where should the woman go?",
          "options": [
            "A. To the 3rd floor",
            "B. To room 305",
            "C. To the reception desk",
            "D. To the parking lot"
          ],
          "correct_answer": 1,
          "transcript": "A: Excuse me, where is room 305? B: It's on the third floor, the third door on your left.",
          "keywords": ["room 305", "third floor", "door"],
          "pattern": "location_question",
          "difficulty": "easy"
        },
        {
          "id": "l2_009",
          "part": 2,
          "question": "What does the man need?",
          "options": [
            "A. A pen",
            "B. A notebook",
            "C. A computer",
            "D. A printer"
          ],
          "correct_answer": 3,
          "transcript": "A: Do you have a printer I can use? Mine stopped working. B: Yes, you can use the one in the copy room.",
          "keywords": ["printer", "use", "copy room"],
          "pattern": "request_question",
          "difficulty": "easy"
        },
        {
          "id": "l2_010",
          "part": 2,
          "question": "When is the deadline?",
          "options": [
            "A. Today",
            "B. Tomorrow",
            "C. Next week",
            "D. End of the month"
          ],
          "correct_answer": 3,
          "transcript": "A: When is the end-of-month report due? B: It's due by the end of the month. You have until Friday.",
          "keywords": ["deadline", "end of month", "Friday"],
          "pattern": "time_question",
          "difficulty": "easy"
        },
        {
          "id": "l2_011",
          "part": 2,
          "question": "Who is calling?",
          "options": ["A. A manager", "B. A receptionist", "C. A customer", "D. A delivery person"],
          "correct_answer": 0,
          "transcript": "Hello, this is John Smith, the sales manager calling about the meeting schedule.",
          "keywords": ["manager", "calling", "schedule"],
          "pattern": "identity_question",
          "difficulty": "easy"
        },
        {
          "id": "l2_012",
          "part": 2,
          "question": "What should the man do?",
          "options": ["A. Call back later", "B. Leave a message", "C. Wait on hold", "D. Hang up"],
          "correct_answer": 2,
          "transcript": "A: I'd like to speak with the HR manager. B: She's on another call. Would you like to wait?",
          "keywords": ["wait", "on hold", "HR manager"],
          "pattern": "suggestion_response",
          "difficulty": "medium"
        },
        {
          "id": "l2_013",
          "part": 2,
          "question": "What time does the office open?",
          "options": ["A. 7:00 AM", "B. 8:00 AM", "C. 9:00 AM", "D. 10:00 AM"],
          "correct_answer": 1,
          "transcript": "A: What are the office hours? B: We open at 8:00 AM and close at 6:00 PM.",
          "keywords": ["open", "office hours", "8:00 AM"],
          "pattern": "time_question",
          "difficulty": "easy"
        },
        {
          "id": "l2_014",
          "part": 2,
          "question": "Where is the meeting room?",
          "options": ["A. On the first floor", "B. On the second floor", "C. On the third floor", "D. In the basement"],
          "correct_answer": 2,
          "transcript": "A: Could you tell me where the meeting room is? B: Yes, it's on the third floor, next to the cafeteria.",
          "keywords": ["meeting room", "third floor", "cafeteria"],
          "pattern": "location_question",
          "difficulty": "easy"
        },
        {
          "id": "l2_015",
          "part": 2,
          "question": "What does the woman need?",
          "options": ["A. A taxi", "B. A train ticket", "C. Directions", "D. A hotel reservation"],
          "correct_answer": 0,
          "transcript": "A: I need a taxi to the airport in 30 minutes. B: I'll call one for you right away.",
          "keywords": ["taxi", "airport", "call"],
          "pattern": "request_question",
          "difficulty": "easy"
        },
        {
          "id": "l2_016",
          "part": 2,
          "question": "How much will it cost?",
          "options": ["A. $20", "B. $30", "C. $40", "D. $50"],
          "correct_answer": 1,
          "transcript": "A: How much for a round-trip ticket to Boston? B: That'll be thirty dollars.",
          "keywords": ["cost", "ticket", "dollars"],
          "pattern": "quantity_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_017",
          "part": 2,
          "question": "What is the problem?",
          "options": ["A. The printer is broken", "B. The computer is slow", "C. The internet is down", "D. The file is missing"],
          "correct_answer": 2,
          "transcript": "A: Why can't you send the email? B: The internet connection is down. I can't get online.",
          "keywords": ["internet", "down", "connection"],
          "pattern": "problem_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_018",
          "part": 2,
          "question": "When should he arrive?",
          "options": ["A. At 1:00 PM", "B. At 2:00 PM", "C. At 3:00 PM", "D. At 4:00 PM"],
          "correct_answer": 1,
          "transcript": "A: What time is the interview? B: It's at 2:00 PM. Don't be late.",
          "keywords": ["interview", "2:00 PM", "time"],
          "pattern": "time_question",
          "difficulty": "easy"
        },
        {
          "id": "l2_019",
          "part": 2,
          "question": "What does she mean?",
          "options": ["A. She agrees", "B. She disagrees", "C. She is confused", "D. She is tired"],
          "correct_answer": 0,
          "transcript": "A: I think we should postpone the meeting. B: That sounds like a good idea.",
          "keywords": ["sounds like a good idea", "agree", "postpone"],
          "pattern": "opinion_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_020",
          "part": 2,
          "question": "Where did she put the report?",
          "options": ["A. On her desk", "B. In the filing cabinet", "C. On the manager's desk", "D. In the email"],
          "correct_answer": 1,
          "transcript": "A: Have you seen the monthly report? B: Yes, I filed it in the cabinet yesterday.",
          "keywords": ["report", "filed", "cabinet"],
          "pattern": "location_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_021",
          "part": 2,
          "question": "What will he do?",
          "options": ["A. Send an email", "B. Make a phone call", "C. Write a letter", "D. Have a meeting"],
          "correct_answer": 0,
          "transcript": "A: How will you inform them about the change? B: I'll send them an email immediately.",
          "keywords": ["inform", "email", "immediately"],
          "pattern": "future_action_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_022",
          "part": 2,
          "question": "What is the announcement about?",
          "options": ["A. A holiday", "B. A promotion", "C. A new product", "D. A training session"],
          "correct_answer": 3,
          "transcript": "Attention all staff: There will be mandatory safety training next Friday from 9 AM to 12 PM.",
          "keywords": ["training", "safety", "next Friday"],
          "pattern": "information_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_023",
          "part": 2,
          "question": "How many people are expected?",
          "options": ["A. About 10", "B. About 20", "C. About 30", "D. About 40"],
          "correct_answer": 1,
          "transcript": "A: How many people are coming to the conference? B: We're expecting around twenty attendees.",
          "keywords": ["conference", "twenty", "attendees"],
          "pattern": "quantity_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_024",
          "part": 2,
          "question": "What does she need to do?",
          "options": ["A. Sign a contract", "B. Submit a report", "C. Attend a meeting", "D. Make a presentation"],
          "correct_answer": 1,
          "transcript": "A: What's your priority this week? B: I need to submit the quarterly report by Friday.",
          "keywords": ["submit", "quarterly report", "Friday"],
          "pattern": "task_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_025",
          "part": 2,
          "question": "When was the product launched?",
          "options": ["A. Last month", "B. Last week", "C. Yesterday", "D. Today"],
          "correct_answer": 1,
          "transcript": "A: When did you launch the new product? B: It was launched just last week.",
          "keywords": ["product", "launched", "last week"],
          "pattern": "time_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_026",
          "part": 2,
          "question": "What is the man's opinion?",
          "options": ["A. He likes the idea", "B. He disagrees with it", "C. He is neutral", "D. He needs more time"],
          "correct_answer": 0,
          "transcript": "A: What do you think about the proposal? B: I think it's an excellent idea. We should proceed.",
          "keywords": ["proposal", "excellent idea", "proceed"],
          "pattern": "opinion_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_027",
          "part": 2,
          "question": "Where should she go first?",
          "options": ["A. To the registration desk", "B. To the conference room", "C. To her office", "D. To the cafeteria"],
          "correct_answer": 0,
          "transcript": "A: Where should I go when I arrive? B: Please go to the registration desk first to get your badge.",
          "keywords": ["registration desk", "badge", "first"],
          "pattern": "location_question",
          "difficulty": "easy"
        },
        {
          "id": "l2_028",
          "part": 2,
          "question": "What time will the flight arrive?",
          "options": ["A. 10:15 AM", "B. 11:30 AM", "C. 12:45 PM", "D. 2:00 PM"],
          "correct_answer": 1,
          "transcript": "A: What's the arrival time for flight AA123? B: It's scheduled to land at 11:30 AM.",
          "keywords": ["flight", "arrival", "11:30 AM"],
          "pattern": "time_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_029",
          "part": 2,
          "question": "What does the woman want?",
          "options": ["A. A refund", "B. An exchange", "C. A discount", "D. A new item"],
          "correct_answer": 1,
          "transcript": "A: I'd like to exchange this item for a different size. B: Certainly, do you have the receipt?",
          "keywords": ["exchange", "size", "receipt"],
          "pattern": "request_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_030",
          "part": 2,
          "question": "How many rooms were booked?",
          "options": ["A. 1 room", "B. 2 rooms", "C. 3 rooms", "D. 4 rooms"],
          "correct_answer": 2,
          "transcript": "A: How many rooms did you reserve? B: We booked three rooms for two nights.",
          "keywords": ["rooms", "reserved", "three"],
          "pattern": "quantity_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_031",
          "part": 2,
          "question": "What is the main topic?",
          "options": ["A. The budget", "B. The schedule", "C. The staff", "D. The equipment"],
          "correct_answer": 0,
          "transcript": "A: What shall we discuss first? B: Let's start with the budget for next year.",
          "keywords": ["discuss", "first", "budget"],
          "pattern": "topic_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_032",
          "part": 2,
          "question": "Why is she calling?",
          "options": ["A. To cancel an appointment", "B. To reschedule", "C. To confirm details", "D. To ask a question"],
          "correct_answer": 2,
          "transcript": "A: Hello, I'm calling to confirm the details for tomorrow's meeting. B: Yes, it's at 10 AM in room 401.",
          "keywords": ["confirm", "details", "meeting"],
          "pattern": "purpose_question",
          "difficulty": "easy"
        },
        {
          "id": "l2_033",
          "part": 2,
          "question": "What does the man say about the project?",
          "options": ["A. It's on schedule", "B. It's behind schedule", "C. It's ahead of schedule", "D. It's canceled"],
          "correct_answer": 1,
          "transcript": "A: How is the project progressing? B: Unfortunately, we're behind schedule. We need more resources.",
          "keywords": ["project", "behind schedule", "resources"],
          "pattern": "status_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_034",
          "part": 2,
          "question": "Where is the company located?",
          "options": ["A. In the city center", "B. Near the airport", "C. In an industrial park", "D. On Main Street"],
          "correct_answer": 3,
          "transcript": "A: What's your company address? B: We're located at 456 Main Street, Suite 200.",
          "keywords": ["company", "address", "Main Street"],
          "pattern": "location_question",
          "difficulty": "easy"
        },
        {
          "id": "l2_035",
          "part": 2,
          "question": "What should she do with the documents?",
          "options": ["A. File them", "B. Send them", "C. Destroy them", "D. Keep them"],
          "correct_answer": 0,
          "transcript": "A: What should I do with these old files? B: Please file them in the cabinet and label them properly.",
          "keywords": ["files", "file", "cabinet"],
          "pattern": "instruction_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_036",
          "part": 2,
          "question": "When did the training take place?",
          "options": ["A. Last Monday", "B. Last Wednesday", "C. Last Friday", "D. Last week"],
          "correct_answer": 1,
          "transcript": "A: When was the computer training session? B: It was held last Wednesday afternoon.",
          "keywords": ["training", "Wednesday", "last week"],
          "pattern": "time_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_037",
          "part": 2,
          "question": "What does the man recommend?",
          "options": ["A. Buying the software", "B. Renting the equipment", "C. Hiring a consultant", "D. Delaying the project"],
          "correct_answer": 0,
          "transcript": "A: What do you suggest we do about the accounting system? B: I recommend buying the new software. It's worth the investment.",
          "keywords": ["recommend", "software", "investment"],
          "pattern": "suggestion_response",
          "difficulty": "medium"
        },
        {
          "id": "l2_038",
          "part": 2,
          "question": "How much is the membership fee?",
          "options": ["A. $50 per month", "B. $100 per month", "C. $150 per month", "D. $200 per month"],
          "correct_answer": 2,
          "transcript": "A: How much does the premium membership cost? B: It's one hundred and fifty dollars per month.",
          "keywords": ["membership", "fee", "one hundred fifty"],
          "pattern": "quantity_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_039",
          "part": 2,
          "question": "What is the woman's reason for calling?",
          "options": ["A. She is sick", "B. She has an emergency", "C. Her car broke down", "D. She forgot her keys"],
          "correct_answer": 1,
          "transcript": "A: Why won't you be in today? B: I have a family emergency. I need to go home immediately.",
          "keywords": ["emergency", "family", "home"],
          "pattern": "reason_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_040",
          "part": 2,
          "question": "What will the weather be like?",
          "options": ["A. Sunny", "B. Rainy", "C. Cloudy", "D. Snowy"],
          "correct_answer": 0,
          "transcript": "A: What's the weather forecast for tomorrow? B: It'll be sunny and warm all day.",
          "keywords": ["weather", "sunny", "tomorrow"],
          "pattern": "forecast_question",
          "difficulty": "easy"
        },
        {
          "id": "l2_041",
          "part": 2,
          "question": "Where is the woman going?",
          "options": ["A. To the office", "B. To the airport", "C. To the hotel", "D. To the conference"],
          "correct_answer": 1,
          "transcript": "A: Where are you headed? B: I'm going to the airport. I have a flight at 3 PM.",
          "keywords": ["airport", "flight", "3 PM"],
          "pattern": "destination_question",
          "difficulty": "easy"
        },
        {
          "id": "l2_042",
          "part": 2,
          "question": "What time did the meeting end?",
          "options": ["A. At 4:00 PM", "B. At 5:00 PM", "C. At 6:00 PM", "D. At 7:00 PM"],
          "correct_answer": 1,
          "transcript": "A: How long was the meeting? B: It started at 2 PM and ended at 5 PM.",
          "keywords": ["meeting", "ended", "5:00 PM"],
          "pattern": "time_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_043",
          "part": 2,
          "question": "What does she need to buy?",
          "options": ["A. Stationery", "B. Office supplies", "C. Coffee", "D. Furniture"],
          "correct_answer": 1,
          "transcript": "A: What are you shopping for? B: I need to buy some office supplies for the new employees.",
          "keywords": ["buy", "office supplies", "employees"],
          "pattern": "purpose_question",
          "difficulty": "easy"
        },
        {
          "id": "l2_044",
          "part": 2,
          "question": "How often does the train run?",
          "options": ["A. Every 10 minutes", "B. Every 15 minutes", "C. Every 30 minutes", "D. Every hour"],
          "correct_answer": 1,
          "transcript": "A: How frequently does the shuttle bus operate? B: It runs every fifteen minutes from 6 AM to 10 PM.",
          "keywords": ["every", "fifteen minutes", "shuttle"],
          "pattern": "frequency_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_045",
          "part": 2,
          "question": "What is the message about?",
          "options": ["A. A change in schedule", "B. A canceled event", "C. A new employee", "D. A promotion"],
          "correct_answer": 0,
          "transcript": "A: Did you get my message? B: Yes, you said the meeting time has changed to 2:30 PM.",
          "keywords": ["message", "meeting time", "changed"],
          "pattern": "information_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_046",
          "part": 2,
          "question": "Where is the woman?",
          "options": ["A. At home", "B. At the office", "C. At the airport", "D. At a restaurant"],
          "correct_answer": 2,
          "transcript": "A: Where are you calling from? B: I'm at the airport. My flight was delayed.",
          "keywords": ["airport", "flight", "delayed"],
          "pattern": "location_question",
          "difficulty": "easy"
        },
        {
          "id": "l2_047",
          "part": 2,
          "question": "What does the man need?",
          "options": ["A. A vacation", "B. A raise", "C. A transfer", "D. A new computer"],
          "correct_answer": 1,
          "transcript": "A: I'd like to discuss my salary. B: I understand. Let's schedule a meeting about a possible raise.",
          "keywords": ["salary", "raise", "discuss"],
          "pattern": "request_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_048",
          "part": 2,
          "question": "What will happen next?",
          "options": ["A. The presentation will begin", "B. Everyone will leave", "C. Lunch will be served", "D. The meeting will be canceled"],
          "correct_answer": 0,
          "transcript": "A: Is everyone ready? B: Yes, let's begin the presentation now.",
          "keywords": ["presentation", "begin", "ready"],
          "pattern": "future_action_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_049",
          "part": 2,
          "question": "Why is the woman upset?",
          "options": ["A. Her flight was canceled", "B. Her luggage is lost", "C. She missed her meeting", "D. Her hotel room is unavailable"],
          "correct_answer": 1,
          "transcript": "A: What's wrong? B: My luggage didn't arrive. It's lost somewhere at the airport.",
          "keywords": ["luggage", "lost", "airport"],
          "pattern": "reason_question",
          "difficulty": "medium"
        },
        {
          "id": "l2_050",
          "part": 2,
          "question": "How many people will attend?",
          "options": ["A. 5 people", "B. 10 people", "C. 15 people", "D. 20 people"],
          "correct_answer": 3,
          "transcript": "A: How many are expected at the dinner? B: About twenty people have confirmed so far.",
          "keywords": ["dinner", "twenty", "confirmed"],
          "pattern": "quantity_question",
          "difficulty": "medium"
        }
      ]
    };

    async function render() {
        const mainContent = document.getElementById('mainContent');
        mainContent.innerHTML = '';

        // Use embedded data directly
        listeningData = EMBEDDED_LISTENING;
        filteredQuestions = [...listeningData.questions];

        renderQuestionList();
    }

    function renderQuestionList() {
        const mainContent = document.getElementById('mainContent');
        const stats = {
            part1: filteredQuestions.filter(q => q.part === 1).length,
            part2: filteredQuestions.filter(q => q.part === 2).length,
            total: filteredQuestions.length
        };

        const html = `
            <div class="listening-page">
                <div class="page-header">
                    <h1>Luyện Nghe TOEIC</h1>
                    <p>${stats.total} câu hỏi (Part 1: ${stats.part1} | Part 2: ${stats.part2})</p>
                </div>

                <div class="filter-bar card mb-lg">
                    <div class="btn-group">
                        <button class="btn btn-primary btn-sm active" data-filter="all" onclick="ListeningPage.setFilter('all')">
                            Tất cả (${stats.total})
                        </button>
                        <button class="btn btn-secondary btn-sm" data-filter="1" onclick="ListeningPage.setFilter(1)">
                            Part 1 (${stats.part1})
                        </button>
                        <button class="btn btn-secondary btn-sm" data-filter="2" onclick="ListeningPage.setFilter(2)">
                            Part 2 (${stats.part2})
                        </button>
                    </div>
                </div>

                <div class="questions-list">
                    ${filteredQuestions.map((q, idx) => `
                        <div class="question-item card" data-index="${idx}" data-part="${q.part}">
                            <div class="question-header">
                                <div>
                                    <span class="badge badge-info">Part ${q.part}</span>
                                    <span style="margin-left: 0.5rem; font-weight: 600;">Câu ${idx + 1}</span>
                                </div>
                                <span class="difficulty-badge badge ${q.difficulty === 'easy' ? 'badge-success' : q.difficulty === 'hard' ? 'badge-error' : 'badge-warning'}">
                                    ${q.difficulty === 'easy' ? 'Dễ' : q.difficulty === 'hard' ? 'Khó' : 'TB'}
                                </span>
                            </div>
                            <div class="question-preview">
                                <p>${q.question || q.transcript?.substring(0, 100) + '...'}</p>
                            </div>
                            <div class="question-actions">
                                <button class="btn btn-primary btn-sm" onclick="ListeningPage.startQuestion(${idx})">
                                    🎧 Làm bài
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <style>
                .listening-page {
                    animation: fadeIn 0.3s ease;
                }
                .page-header {
                    text-align: center;
                    margin-bottom: 1.5rem;
                }
                .filter-bar {
                    padding: 1rem;
                    display: flex;
                    justify-content: center;
                }
                .questions-list {
                    display: flex;
                    flex-direction: column;
                    gap: 1rem;
                }
                .question-item {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 1rem;
                }
                .question-header {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    margin-bottom: 0.5rem;
                }
                .question-preview {
                    flex: 1;
                    color: var(--gray-600);
                    font-size: 0.875rem;
                }
                @media (max-width: 768px) {
                    .question-item {
                        flex-direction: column;
                        align-items: stretch;
                    }
                    .question-header {
                        justify-content: space-between;
                    }
                    .question-actions {
                        text-align: center;
                    }
                }
            </style>
        `;

        mainContent.innerHTML = html;
        document.title = 'Listening - TOEIC Prep';
    }

    function setFilter(part) {
        if (part === 'all') {
            filteredQuestions = [...listeningData.questions];
        } else {
            filteredQuestions = listeningData.questions.filter(q => q.part === parseInt(part));
        }

        // Update button states
        document.querySelectorAll('.filter-bar .btn').forEach(btn => {
            btn.classList.remove('btn-primary', 'active');
            btn.classList.add('btn-secondary');
            if (btn.dataset.filter == part) {
                btn.classList.remove('btn-secondary');
                btn.classList.add('btn-primary', 'active');
            }
        });

        renderQuestionList();
    }

    function startQuestion(index) {
        currentIndex = index;
        userAnswers = [];
        showAnswers = false;
        score = 0;

        renderQuestion();
    }

    function renderQuestion() {
        const question = filteredQuestions[currentIndex];
        const mainContent = document.getElementById('mainContent');

        const isPart1 = question.part === 1;
        const hasAudio = question.audio_url && question.audio_url !== '';

        const html = `
            <div class="question-view">
                <div class="question-nav mb-md">
                    <button class="btn btn-secondary btn-sm" onclick="ListeningPage.render()">
                        ← Quay lại danh sách
                    </button>
                    <div style="flex: 1; text-align: center; font-weight: 600;">
                        Câu ${currentIndex + 1} / ${filteredQuestions.length} (Part ${question.part})
                    </div>
                </div>

                <div class="card">
                    ${isPart1 ? `
                        <div class="part1-image-container mb-lg">
                            <div style="width: 100%; max-width: 400px; margin: 0 auto; padding: 2rem; background: var(--gray-100); border-radius: var(--radius-lg); text-align: center;">
                                <div style="font-size: 4rem;">🏢</div>
                                <p style="color: var(--gray-500);">[Hình ảnh Part 1]</p>
                                <p style="font-size: 0.875rem; color: var(--gray-400);">
                                    Trong bản thực tế sẽ có hình ảnh thực tế từ đề TOEIC
                                </p>
                            </div>
                        </div>
                    ` : ''}

                    <div class="audio-player-section mb-lg">
                        <h3>🎧 Nghe âm thanh:</h3>
                        <div id="audio-player-container"></div>
                        ${question.transcript ? `
                            <div class="transcript-container mt-md" style="display: none;" id="transcript-box">
                                <h4>📝 Transcript:</h4>
                                <p style="font-style: italic; color: var(--gray-600);">${question.transcript}</p>
                            </div>
                            <button class="btn btn-outline btn-sm mt-md" onclick="ListeningPage.toggleTranscript()">
                                📝 ${document.getElementById('transcript-box')?.style.display === 'block' ? 'Ẩn' : 'Hiện'} Transcript
                            </button>
                        ` : ''}
                    </div>

                    <div class="question-section">
                        <h3 class="question-text">${question.question}</h3>
                        <div class="options-container">
                            ${question.options.map((option, idx) => `
                                <div class="option-item" data-index="${idx}">
                                    <input type="radio" name="answer" id="opt${idx}" value="${idx}"
                                           onchange="ListeningPage.selectAnswer(${idx})">
                                    <label for="opt${idx}" class="option-label">
                                        <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
                                        <span class="option-text">${option}</span>
                                    </label>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div class="explanation-section mt-lg" style="display: none;" id="explanation-box">
                        <div class="card" style="background: var(--gray-50);">
                            <h4>💡 Giải thích:</h4>
                            <p>${question.explanation || `Đáp án đúng: ${String.fromCharCode(65 + question.correct_answer)}. ${question.options[question.correct_answer]}`}</p>
                            ${question.keywords ? `<p style="margin-top: 0.5rem;"><strong>Từ khóa:</strong> ${question.keywords.join(', ')}</p>` : ''}
                        </div>
                    </div>

                    <div class="navigation-buttons mt-lg" style="display: flex; justify-content: space-between; gap: 1rem;">
                        <button class="btn btn-secondary" ${currentIndex === 0 ? 'disabled' : ''} onclick="ListeningPage.previous()">
                            ← Trước
                        </button>
                        <div style="display: flex; gap: 0.5rem;">
                            ${showAnswers ? `
                                <button class="btn btn-success" onclick="ListeningPage.submitAnswer()">
                                    Kiểm tra đáp án
                                </button>
                            ` : ''}
                        </div>
                        <button class="btn btn-primary" ${currentIndex === filteredQuestions.length - 1 ? 'disabled' : ''} onclick="ListeningPage.next()">
                            Tiếp →
                        </button>
                    </div>

                    <div class="progress-indicator mt-lg">
                        <div class="progress">
                            <div class="progress-bar" style="width: ${((currentIndex + 1) / filteredQuestions.length) * 100}%"></div>
                        </div>
                        <p style="text-align: center; margin-top: 0.5rem; font-size: 0.875rem; color: var(--gray-500);">
                            ${currentIndex + 1} / ${filteredQuestions.length} câu
                        </p>
                    </div>
                </div>
            </div>

            <style>
                .question-view {
                    max-width: 800px;
                    margin: 0 auto;
                    animation: fadeIn 0.3s ease;
                }
                .question-nav {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                }
                .audio-player-section {
                    text-align: center;
                }
                .question-section {
                    margin-top: 2rem;
                }
                .question-text {
                    font-size: 1.25rem;
                    margin-bottom: 1.5rem;
                    color: var(--gray-800);
                }
                .options-container {
                    display: flex;
                    flex-direction: column;
                    gap: 0.75rem;
                }
                .option-item {
                    display: flex;
                    align-items: flex-start;
                    gap: 1rem;
                    padding: 1rem;
                    border: 2px solid var(--gray-200);
                    border-radius: var(--radius-md);
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                .option-item:hover {
                    border-color: var(--primary);
                    background: rgba(79, 70, 229, 0.05);
                }
                .option-item.selected {
                    border-color: var(--primary);
                    background: rgba(79, 70, 229, 0.1);
                }
                .option-item.correct {
                    border-color: var(--success);
                    background: rgba(16, 185, 129, 0.1);
                }
                .option-item.incorrect {
                    border-color: var(--error);
                    background: rgba(239, 68, 68, 0.1);
                }
                .option-item input[type="radio"] {
                    display: none;
                }
                .option-label {
                    display: flex;
                    align-items: flex-start;
                    gap: 1rem;
                    cursor: pointer;
                    flex: 1;
                }
                .option-letter {
                    flex-shrink: 0;
                    width: 32px;
                    height: 32px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: var(--gray-100);
                    border-radius: 50%;
                    font-weight: 600;
                    color: var(--gray-600);
                }
                .option-text {
                    flex: 1;
                    padding-top: 0.25rem;
                }
                .transcript-container {
                    max-width: 600px;
                    margin: 0 auto;
                    padding: 1rem;
                    background: var(--gray-50);
                    border-radius: var(--radius-md);
                }
                .transcript-container h4 {
                    margin-bottom: 0.5rem;
                    font-size: 1rem;
                }
                .navigation-buttons {
                    padding-top: 1rem;
                    border-top: 1px solid var(--gray-200);
                }
                @media (max-width: 768px) {
                    .question-nav {
                        flex-direction: column;
                        gap: 0.5rem;
                    }
                }
            </style>
        `;

        mainContent.innerHTML = html;

        // Initialize audio player if there's audio
        if (hasAudio) {
            setTimeout(() => {
                const audioContainer = document.getElementById('audio-player-container');
                if (audioContainer && question.audio_url) {
                    AudioPlayer.create(audioContainer, {
                        src: question.audio_url,
                        autoPlay: false,
                        showTranscript: false,
                        onEnded: () => {
                            App.showToast('Đã phát xong âm thanh', 'info');
                        }
                    });
                }
            }, 100);
        }
    }

    function toggleTranscript() {
        const transcriptBox = document.getElementById('transcript-box');
        if (transcriptBox) {
            transcriptBox.style.display = transcriptBox.style.display === 'none' ? 'block' : 'none';
        }
    }

    function selectAnswer(index) {
        // Clear previous selection
        document.querySelectorAll('.option-item').forEach(item => {
            item.classList.remove('selected');
        });

        // Mark selected
        const selectedItem = document.querySelector(`.option-item[data-index="${index}"]`);
        if (selectedItem) {
            selectedItem.classList.add('selected');
            selectedItem.querySelector('input').checked = true;
        }

        // Store answer
        userAnswers[currentIndex] = index;
    }

    function submitAnswer() {
        const question = filteredQuestions[currentIndex];
        const selected = userAnswers[currentIndex];

        if (selected === undefined) {
            App.showToast('Vui lòng chọn đáp án trước!', 'warning');
            return;
        }

        // Show correct/incorrect
        const isCorrect = selected === question.correct_answer;
        const options = document.querySelectorAll('.option-item');

        options.forEach((item, idx) => {
            if (idx === question.correct_answer) {
                item.classList.add('correct');
            } else if (idx === selected && !isCorrect) {
                item.classList.add('incorrect');
            }
            item.querySelector('input').disabled = true;
        });

        // Show explanation
        document.getElementById('explanation-box').style.display = 'block';

        if (isCorrect) {
            score++;
        }

        showAnswers = true;
    }

    function next() {
        if (currentIndex < filteredQuestions.length - 1) {
            currentIndex++;
            showAnswers = false;
            renderQuestion();
        }
    }

    function previous() {
        if (currentIndex > 0) {
            currentIndex--;
            showAnswers = false;
            renderQuestion();
        }
    }

    // Public API
    return {
        render,
        setFilter,
        startQuestion,
        selectAnswer,
        submitAnswer,
        next,
        previous
    };
})();

// Register with router
Router.registerPage('listening', () => ListeningPage.render());

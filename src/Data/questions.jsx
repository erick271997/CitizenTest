
export function pickRandomQuestions(list = questions, count = 20) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

const questions = [
  {
    id: 1,
    category: "American Government",
    question: "What is the supreme law of the land?",
    options: [
      "The Declaration of Independence",
      "The Constitution",
      "The Bill of Rights",
      "The Congress"
    ],
    answer: "The Constitution",
    explanation:
      "The Constitution is the supreme law of the United States. All laws must follow it."
  },
  {
    id: 2,
    category: "American Government",
    question: "What does the Constitution do?",
    options: [
      "Declares independence",
      "Sets up the government",
      "Elects the president",
      "Creates state borders"
    ],
    answer: "Sets up the government",
    explanation:
      "The Constitution establishes the structure of the U.S. government and defines its powers."
  },
  {
    id: 3,
    category: "American Government",
    question: "The idea of self-government is in the first three words of the Constitution. What are these words?",
    options: [
      "We the People",
      "United States Constitution",
      "Life, Liberty, Happiness",
      "In God We Trust"
    ],
    answer: "We the People",
    explanation:
      "The words 'We the People' express the principle that government gets its authority from the people."
  },
  {
    id: 4,
    category: "American Government",
    question: "What is an amendment?",
    options: [
      "A presidential election",
      "A court decision",
      "A change or addition to the Constitution",
      "A state law"
    ],
    answer: "A change or addition to the Constitution",
    explanation:
      "An amendment is a formal change or addition to the Constitution."
  },
  {
    id: 5,
    category: "American Government",
    question: "What do we call the first ten amendments to the Constitution?",
    options: [
      "The Federalist Papers",
      "The Bill of Rights",
      "The Declaration",
      "The Articles of Confederation"
    ],
    answer: "The Bill of Rights",
    explanation:
      "The first ten amendments are known as the Bill of Rights. They protect important individual freedoms."
  },
  {
    id: 6,
    category: "American Government",
    question: "What is one right or freedom from the First Amendment?",
    options: [
      "The right to drive",
      "Freedom of speech",
      "The right to own a car",
      "The right to avoid taxes"
    ],
    answer: "Freedom of speech",
    explanation:
      "The First Amendment protects freedoms including speech, religion, the press, assembly, and petition."
  },
  {
    id: 7,
    category: "American Government",
    question: "How many amendments does the Constitution have?",
    options: [
      "10",
      "21",
      "27",
      "50"
    ],
    answer: "27",
    explanation:
      "The U.S. Constitution has 27 amendments."
  },
  {
    id: 8,
    category: "American History",
    question: "What did the Declaration of Independence do?",
    options: [
      "Declared independence from Great Britain",
      "Created the Constitution",
      "Ended the Civil War",
      "Established the Supreme Court"
    ],
    answer: "Declared independence from Great Britain",
    explanation:
      "The Declaration of Independence announced that the American colonies were free from British rule."
  },

  {
    id: 9,
    category: "American Government",
    question: "What founding document said the American colonies were free from Britain?",
    options: ["Declaration of Independence", "U.S. Constitution", "Bill of Rights", "Federalist Papers"],
    answer: "Declaration of Independence",
    explanation: "The Declaration of Independence announced that the colonies were free from British control."
  },
  {
    id: 10,
    category: "American Government",
    question: "Name two important ideas from the Declaration of Independence and the U.S. Constitution.",
    options: ["Equality and liberty", "Taxes and trade", "War and peace", "Presidents and Congress"],
    answer: "Equality and liberty",
    explanation: "Important ideas include equality, liberty, natural rights, limited government, and self-government. Name two."
  },
  {
    id: 11,
    category: "American Government",
    question: "The words 'Life, Liberty, and the pursuit of Happiness' are in what founding document?",
    options: ["Declaration of Independence", "U.S. Constitution", "Bill of Rights", "Articles of Confederation"],
    answer: "Declaration of Independence",
    explanation: "These words appear in the Declaration of Independence."
  },
  {
    id: 12,
    category: "American Government",
    question: "What is the economic system of the United States?",
    options: ["Capitalism", "Communism", "Socialism", "Monarchy"],
    answer: "Capitalism",
    explanation: "The United States has a capitalist or free-market economy."
  },
  {
    id: 13,
    category: "American Government",
    question: "What is the rule of law?",
    options: ["Everyone must follow the law", "Only citizens follow the law", "The President is above the law", "Only judges follow the law"],
    answer: "Everyone must follow the law",
    explanation: "Everyone, including government leaders, must obey the law."
  },
  {
    id: 14,
    category: "American Government",
    question: "Many documents influenced the U.S. Constitution. Name one.",
    options: ["Declaration of Independence", "The Gettysburg Address", "The Emancipation Proclamation", "The Louisiana Purchase"],
    answer: "Declaration of Independence",
    explanation: "Other accepted answers include the Articles of Confederation, Federalist Papers, and Mayflower Compact."
  },
  {
    id: 15,
    category: "American Government",
    question: "There are three branches of government. Why?",
    options: ["Separation of powers", "To give all power to the President", "To eliminate elections", "To give states control of Congress"],
    answer: "Separation of powers",
    explanation: "The branches limit each other's power through checks and balances."
  },
  {
    id: 16,
    category: "American Government",
    question: "Name the three branches of government.",
    options: ["Legislative, executive, and judicial", "Federal, state, and local", "President, governor, and mayor", "Senate, police, and courts"],
    answer: "Legislative, executive, and judicial",
    explanation: "The three branches are legislative, executive, and judicial."
  },
  {
    id: 17,
    category: "American Government",
    question: "The President of the United States is in charge of which branch of government?",
    options: ["Executive branch", "Legislative branch", "Judicial branch", "State branch"],
    answer: "Executive branch",
    explanation: "The President leads the executive branch."
  },
  {
    id: 18,
    category: "American Government",
    question: "What part of the federal government writes laws?",
    options: ["U.S. Congress", "Supreme Court", "The President alone", "The Cabinet"],
    answer: "U.S. Congress",
    explanation: "Congress is the legislative branch and writes federal laws."
  },
  {
    id: 19,
    category: "American Government",
    question: "What are the two parts of the U.S. Congress?",
    options: ["Senate and House of Representatives", "President and Cabinet", "Supreme Court and Senate", "Governors and mayors"],
    answer: "Senate and House of Representatives",
    explanation: "Congress consists of the Senate and the House of Representatives."
  },
  {
    id: 20,
    category: "American Government",
    question: "Name one power of the U.S. Congress.",
    options: ["Writes laws", "Appoints governors", "Commands state police", "Chooses every mayor"],
    answer: "Writes laws",
    explanation: "Congress writes laws, declares war, and makes the federal budget."
  },
  {
    id: 21,
    category: "American Government",
    question: "How many U.S. senators are there?",
    options: ["100", "50", "435", "200"],
    answer: "100",
    explanation: "There are two senators from each of the 50 states."
  },
  {
    id: 22,
    category: "American Government",
    question: "How long is a term for a U.S. senator?",
    options: ["Six years", "Two years", "Four years", "Eight years"],
    answer: "Six years",
    explanation: "A U.S. senator serves a six-year term."
  },
  {
    id: 23,
    category: "American Government",
    question: "Who is one of your state's U.S. senators now?",
    options: ["Answers will vary", "The President", "The Chief Justice", "The Speaker of the House"],
    answer: "Answers will vary",
    explanation: "The correct answer depends on the state where the applicant lives. Check the current senators at senate.gov."
  },
  {
    id: 24,
    category: "American Government",
    question: "How many voting members are in the House of Representatives?",
    options: ["435", "100", "50", "250"],
    answer: "435",
    explanation: "The House of Representatives has 435 voting members."
  },
  {
    id: 25,
    category: "American Government",
    question: "How long is a term for a member of the House of Representatives?",
    options: ["Two years", "Four years", "Six years", "Eight years"],
    answer: "Two years",
    explanation: "Representatives serve two-year terms."
  },
  {
    id: 26,
    category: "American Government",
    question: "Why do U.S. representatives serve shorter terms than U.S. senators?",
    options: ["To more closely follow public opinion", "Because they are appointed", "Because they serve for life", "Because they represent the President"],
    answer: "To more closely follow public opinion",
    explanation: "Shorter terms allow representatives to respond more frequently to voters."
  },
  {
    id: 27,
    category: "American Government",
    question: "How many senators does each state have?",
    options: ["Two", "One", "Three", "Four"],
    answer: "Two",
    explanation: "Every state has two U.S. senators."
  },
  {
    id: 28,
    category: "American Government",
    question: "Why does each state have two senators?",
    options: ["Equal representation", "Because of population", "Because states have two governors", "Because Congress has two branches"],
    answer: "Equal representation",
    explanation: "Each state has equal representation in the Senate. This was part of the Great Compromise."
  },
  {
    id: 29,
    category: "American Government",
    question: "Name your U.S. representative.",
    options: ["Answers will vary", "The President", "The Vice President", "The Chief Justice"],
    answer: "Answers will vary",
    explanation: "The correct answer depends on the applicant's congressional district. Check house.gov."
  },
  {
    id: 30,
    category: "American Government",
    question: "What is the name of the Speaker of the House of Representatives now?",
    options: ["Mike Johnson", "John Roberts", "Donald Trump", "JD Vance"],
    answer: "Mike Johnson",
    explanation: "This is a current-official question. Verify the answer with USCIS test updates before the interview."
  },
  {
    id: 31,
    category: "American Government",
    question: "Who does a U.S. senator represent?",
    options: ["Citizens of their state", "Only the President", "Only the governor", "People in another country"],
    answer: "Citizens of their state",
    explanation: "A senator represents the people of their state."
  },
  {
    id: 32,
    category: "American Government",
    question: "Who elects U.S. senators?",
    options: ["Citizens from their state", "The President", "The Supreme Court", "The governors"],
    answer: "Citizens from their state",
    explanation: "Voters in each state elect their senators."
  },
  {
    id: 33,
    category: "American Government",
    question: "Who does a member of the House of Representatives represent?",
    options: ["People in their congressional district", "The entire world", "Only the President", "The Supreme Court"],
    answer: "People in their congressional district",
    explanation: "A representative represents the people of their congressional district."
  },
  {
    id: 34,
    category: "American Government",
    question: "Who elects members of the House of Representatives?",
    options: ["Citizens from their congressional district", "The President", "The Senate", "The Supreme Court"],
    answer: "Citizens from their congressional district",
    explanation: "Voters in each congressional district elect their representative."
  },
  {
    id: 35,
    category: "American Government",
    question: "Some states have more representatives than other states. Why?",
    options: ["Because of the state's population", "Because they have more senators", "Because they are older states", "Because of their size in land area"],
    answer: "Because of the state's population",
    explanation: "The number of representatives depends on each state's population."
  },
  {
    id: 36,
    category: "American Government",
    question: "The President of the United States is elected for how many years?",
    options: ["Four years", "Two years", "Six years", "Ten years"],
    answer: "Four years",
    explanation: "The President serves a four-year term."
  },
  {
    id: 37,
    category: "American Government",
    question: "The President of the United States can serve only two terms. Why?",
    options: ["Because of the 22nd Amendment", "Because of the 1st Amendment", "Because Congress decides every year", "Because the Supreme Court elects the President"],
    answer: "Because of the 22nd Amendment",
    explanation: "The 22nd Amendment limits a President to two elected terms."
  },
  {
    id: 38,
    category: "American Government",
    question: "What is the name of the President of the United States now?",
    options: ["Donald J. Trump", "Joe Biden", "Barack Obama", "George W. Bush"],
    answer: "Donald J. Trump",
    explanation: "This is a current-official question. Verify the answer with USCIS test updates before the interview."
  },
  {
    id: 39,
    category: "American Government",
    question: "What is the name of the Vice President of the United States now?",
    options: ["JD Vance", "Kamala Harris", "Mike Johnson", "John Roberts"],
    answer: "JD Vance",
    explanation: "This is a current-official question. Verify the answer with USCIS test updates before the interview."
  },
  {
    id: 40,
    category: "American Government",
    question: "If the President can no longer serve, who becomes President?",
    options: ["The Vice President", "The Speaker of the House", "The Chief Justice", "The Secretary of State"],
    answer: "The Vice President",
    explanation: "The Vice President becomes President if the President can no longer serve."
  },

  {
    id: 41,
    category: "American Government",
    question: "Name one power of the president.",
    options: ["Signs bills into law", "Writes all laws", "Elects senators", "Appoints governors"],
    answer: "Signs bills into law",
    explanation: "The President can sign bills, veto bills, enforce laws, serve as Commander in Chief, act as Chief Diplomat, and appoint federal judges."
  },
  {
    id: 42,
    category: "American Government",
    question: "Who is Commander in Chief of the U.S. military?",
    options: ["The President", "The Vice President", "The Speaker of the House", "The Chief Justice"],
    answer: "The President",
    explanation: "The President is Commander in Chief of the U.S. military."
  },
  {
    id: 43,
    category: "American Government",
    question: "Who signs bills to become laws?",
    options: ["The President", "The Chief Justice", "The Secretary of State", "The Senate Majority Leader"],
    answer: "The President",
    explanation: "The President signs bills to make them laws."
  },
  {
    id: 44,
    category: "American Government",
    question: "Who vetoes bills?",
    options: ["The President", "The Supreme Court", "The Senate", "The Secretary of State"],
    answer: "The President",
    explanation: "The President can veto a bill passed by Congress."
  },
  {
    id: 45,
    category: "American Government",
    question: "Who appoints federal judges?",
    options: ["The President", "The voters", "The governors", "The Speaker of the House"],
    answer: "The President",
    explanation: "The President appoints federal judges."
  },
  {
    id: 46,
    category: "American Government",
    question: "The executive branch has many parts. Name one.",
    options: ["The Cabinet", "The Supreme Court", "The Senate", "The House of Representatives"],
    answer: "The Cabinet",
    explanation: "The executive branch includes the President, the Cabinet, and federal departments and agencies."
  },
  {
    id: 47,
    category: "American Government",
    question: "What does the President's Cabinet do?",
    options: ["Advises the President", "Writes the Constitution", "Elects the President", "Decides Supreme Court cases"],
    answer: "Advises the President",
    explanation: "The Cabinet advises the President."
  },
  {
    id: 48,
    category: "American Government",
    question: "What are two Cabinet-level positions?",
    options: [
      "Secretary of State and Secretary of the Treasury",
      "Governor and mayor",
      "Senator and representative",
      "Chief Justice and Speaker of the House"
    ],
    answer: "Secretary of State and Secretary of the Treasury",
    explanation: "Other accepted positions include Attorney General and Secretaries of Defense, Education, Labor, and other federal departments. Name two."
  },
  {
    id: 49,
    category: "American Government",
    question: "Why is the Electoral College important?",
    options: ["It decides who is elected President", "It chooses Supreme Court justices", "It writes federal laws", "It elects governors"],
    answer: "It decides who is elected President",
    explanation: "The Electoral College formally determines who is elected President."
  },
  {
    id: 50,
    category: "American Government",
    question: "What is one part of the judicial branch?",
    options: ["The Supreme Court", "The Cabinet", "The Senate", "The Department of State"],
    answer: "The Supreme Court",
    explanation: "The judicial branch includes the Supreme Court and federal courts."
  },
  {
    id: 51,
    category: "American Government",
    question: "What does the judicial branch do?",
    options: ["Reviews laws", "Commands the military", "Writes the federal budget", "Elects the President"],
    answer: "Reviews laws",
    explanation: "The judicial branch reviews and explains laws, resolves legal disputes, and determines whether laws violate the Constitution."
  },
  {
    id: 52,
    category: "American Government",
    question: "What is the highest court in the United States?",
    options: ["The Supreme Court", "The Court of Appeals", "The District Court", "The Senate"],
    answer: "The Supreme Court",
    explanation: "The Supreme Court is the highest court in the United States."
  },
  {
    id: 53,
    category: "American Government",
    question: "How many seats are on the Supreme Court?",
    options: ["Nine", "Seven", "Five", "Eleven"],
    answer: "Nine",
    explanation: "The Supreme Court has nine seats."
  },
  {
    id: 54,
    category: "American Government",
    question: "How many Supreme Court justices are usually needed to decide a case?",
    options: ["Five", "Three", "Seven", "Nine"],
    answer: "Five",
    explanation: "Five justices are usually needed for a majority decision when all nine seats are filled."
  },
  {
    id: 55,
    category: "American Government",
    question: "How long do Supreme Court justices serve?",
    options: ["For life", "Four years", "Six years", "Ten years"],
    answer: "For life",
    explanation: "Supreme Court justices have lifetime appointments, generally serving until retirement, death, or removal."
  },
  {
    id: 56,
    category: "American Government",
    question: "Supreme Court justices serve for life. Why?",
    options: ["To be independent of politics", "To serve the President", "To avoid elections every year", "To control Congress"],
    answer: "To be independent of politics",
    explanation: "Lifetime appointments help protect judicial independence and limit outside political influence."
  },
  {
    id: 57,
    category: "American Government",
    question: "Who is the Chief Justice of the United States now?",
    options: ["John Roberts", "Clarence Thomas", "Samuel Alito", "Elena Kagan"],
    answer: "John Roberts",
    explanation: "John G. Roberts, Jr. is the Chief Justice. Check USCIS test updates before the interview."
  },
  {
    id: 58,
    category: "American Government",
    question: "Name one power that is only for the federal government.",
    options: ["Declare war", "Issue driver's licenses", "Provide public schools", "Create local fire departments"],
    answer: "Declare war",
    explanation: "Other accepted answers include printing paper money, minting coins, creating an army, making treaties, and setting foreign policy."
  },
  {
    id: 59,
    category: "American Government",
    question: "Name one power that is only for the states.",
    options: ["Provide schooling and education", "Declare war", "Print paper money", "Make treaties"],
    answer: "Provide schooling and education",
    explanation: "Other accepted answers include providing police and fire protection, issuing driver's licenses, and approving zoning and land use."
  },
  {
    id: 60,
    category: "American Government",
    question: "What is the purpose of the 10th Amendment?",
    options: [
      "Powers not given to the federal government belong to the states or the people",
      "It gives the President unlimited power",
      "It creates the Supreme Court",
      "It establishes the national anthem"
    ],
    answer: "Powers not given to the federal government belong to the states or the people",
    explanation: "The 10th Amendment reserves powers not delegated to the federal government to the states or the people."
  },
  {
    id: 61,
    category: "American Government",
    question: "Who is the governor of your state now?",
    options: ["Answers will vary", "The President", "The Vice President", "The Chief Justice"],
    answer: "Answers will vary",
    explanation: "The answer depends on the state where the applicant lives. Check the current governor before the interview."
  },
  {
    id: 62,
    category: "American Government",
    question: "What is the capital of your state?",
    options: ["Answers will vary", "Washington, D.C.", "New York City", "Los Angeles"],
    answer: "Answers will vary",
    explanation: "The answer depends on the state where the applicant lives."
  },
  {
    id: 63,
    category: "American Government",
    question: "There are four amendments to the U.S. Constitution about who can vote. Describe one of them.",
    options: [
      "Citizens 18 and older can vote",
      "Only property owners can vote",
      "Only men can vote",
      "Citizens must pay a poll tax to vote"
    ],
    answer: "Citizens 18 and older can vote",
    explanation: "Other accepted answers include no poll tax, voting rights for women and men, and voting rights regardless of race for male citizens."
  },
  {
    id: 64,
    category: "American Government",
    question: "Who can vote in federal elections, run for federal office, and serve on a jury in the United States?",
    options: ["U.S. citizens", "All tourists", "All permanent residents", "All visitors"],
    answer: "U.S. citizens",
    explanation: "These federal civic rights and responsibilities belong to U.S. citizens."
  },
  {
    id: 65,
    category: "American Government",
    question: "What are three rights of everyone living in the United States?",
    options: [
      "Freedom of speech, religion, and assembly",
      "The right to vote in every election, free housing, and free travel",
      "The right to be President, own land, and avoid taxes",
      "The right to ignore laws, drive, and work"
    ],
    answer: "Freedom of speech, religion, and assembly",
    explanation: "Other accepted answers include freedom of expression, petitioning the government, and the right to bear arms. Name three."
  },
  {
    id: 66,
    category: "American Government",
    question: "What do we show loyalty to when we say the Pledge of Allegiance?",
    options: ["The United States and its flag", "The President personally", "The state government", "The Supreme Court"],
    answer: "The United States and its flag",
    explanation: "The Pledge of Allegiance expresses loyalty to the United States and its flag."
  },
  {
    id: 67,
    category: "American Government",
    question: "Name two promises that new citizens make in the Oath of Allegiance.",
    options: [
      "Obey the laws and defend the Constitution",
      "Become President and join Congress",
      "Pay no taxes and never serve on a jury",
      "Give up all personal freedoms and leave the country"
    ],
    answer: "Obey the laws and defend the Constitution",
    explanation: "Other accepted promises include giving up loyalty to other countries, serving the nation or military if needed, and being loyal to the United States. Name two."
  },
  {
    id: 68,
    category: "American Government",
    question: "How can people become United States citizens?",
    options: [
      "Be born in the United States or naturalize",
      "Buy a U.S. passport",
      "Live in the United States for one month",
      "Get a driver's license"
    ],
    answer: "Be born in the United States or naturalize",
    explanation: "People may become citizens by birth under the 14th Amendment, through naturalization, or by derivation under conditions set by Congress."
  },
  {
    id: 69,
    category: "American Government",
    question: "What are two examples of civic participation in the United States?",
    options: [
      "Vote and contact elected officials",
      "Ignore elections and avoid taxes",
      "Refuse to follow laws and avoid jury duty",
      "Move to another country and stop participating"
    ],
    answer: "Vote and contact elected officials",
    explanation: "Other examples include running for office, joining a political or civic group, helping a campaign, and writing to a newspaper. Name two."
  },
  {
    id: 70,
    category: "American Government",
    question: "What is one way Americans can serve their country?",
    options: ["Pay taxes", "Ignore the law", "Avoid voting", "Refuse jury duty"],
    answer: "Pay taxes",
    explanation: "Other accepted answers include voting, obeying the law, serving in the military, running for office, and working for government."
  },
  {
    id: 71,
    category: "American Government",
    question: "Why is it important to pay federal taxes?",
    options: ["It is required by law", "It is optional for everyone", "It is only for tourists", "It is decided by local schools"],
    answer: "It is required by law",
    explanation: "Paying federal taxes is required by law and is a civic duty. Taxes help fund the federal government."
  },
  {
    id: 72,
    category: "American Government",
    question: "It is important for all men age 18 through 25 to register for the Selective Service. Name one reason why.",
    options: ["It is required by law", "It gives them automatic citizenship", "It guarantees a government job", "It allows them to vote at age 16"],
    answer: "It is required by law",
    explanation: "Other accepted answers include civic duty and making a possible military draft fair."
  },
  {
    id: 73,
    category: "American History",
    question: "The colonists came to America for many reasons. Name one.",
    options: ["Religious freedom", "To become kings", "To avoid all laws", "To join the Roman Empire"],
    answer: "Religious freedom",
    explanation: "Other accepted answers include freedom, political liberty, economic opportunity, and escaping persecution."
  },
  {
    id: 74,
    category: "American History",
    question: "Who lived in America before the Europeans arrived?",
    options: ["American Indians and Native Americans", "The British", "The French", "The Spanish"],
    answer: "American Indians and Native Americans",
    explanation: "Native peoples lived in the Americas long before Europeans arrived."
  },
  {
    id: 75,
    category: "American History",
    question: "What group of people was taken and sold as slaves?",
    options: ["Africans", "Australians", "Canadians", "Germans"],
    answer: "Africans",
    explanation: "Africans were forcibly taken and sold into slavery."
  },
  {
    id: 76,
    category: "American History",
    question: "What war did the Americans fight to win independence from Britain?",
    options: ["The American Revolution", "The Civil War", "World War I", "The War of 1812"],
    answer: "The American Revolution",
    explanation: "The American Revolution was fought to win independence from Britain."
  },
  {
    id: 77,
    category: "American History",
    question: "Name one reason why the Americans declared independence from Britain.",
    options: ["High taxes", "They wanted a king", "They wanted to end elections", "They wanted to join France"],
    answer: "High taxes",
    explanation: "Other accepted answers include taxation without representation, the Boston Massacre, the Boston Tea Party, and the Stamp Act."
  },
  {
    id: 78,
    category: "American History",
    question: "Who wrote the Declaration of Independence?",
    options: ["Thomas Jefferson", "George Washington", "Benjamin Franklin", "Abraham Lincoln"],
    answer: "Thomas Jefferson",
    explanation: "Thomas Jefferson was the principal author of the Declaration of Independence."
  },
  {
    id: 79,
    category: "American History",
    question: "When was the Declaration of Independence adopted?",
    options: ["July 4, 1776", "July 4, 1787", "January 1, 1776", "September 17, 1787"],
    answer: "July 4, 1776",
    explanation: "The Declaration of Independence was adopted on July 4, 1776."
  },
  {
    id: 80,
    category: "American History",
    question: "The American Revolution had many important events. Name one.",
    options: [
      "Battle of Bunker Hill",
      "World War I",
      "The Civil War",
      "The Louisiana Purchase"
    ],
    answer: "Battle of Bunker Hill",
    explanation: "Other accepted answers include the Declaration of Independence, Washington crossing the Delaware, the Battle of Saratoga, Valley Forge, and the Battle of Yorktown."
  },

  {
    id: 81,
    category: "American History",
    question: "There were 13 original states. Name five.",
    options: ["New Hampshire, Massachusetts, Rhode Island, Connecticut, and New York", "California, Texas, Florida, Alaska, and Hawaii", "Ohio, Michigan, Indiana, Illinois, and Wisconsin", "Oregon, Washington, Nevada, Arizona, and Utah"],
    answer: "New Hampshire, Massachusetts, Rhode Island, Connecticut, and New York",
    explanation: "These are five of the 13 original states. Other accepted states include New Jersey, Pennsylvania, Delaware, Maryland, Virginia, North Carolina, South Carolina, and Georgia."
  },
  {
    id: 82,
    category: "American History",
    question: "What founding document was written in 1787?",
    options: ["The U.S. Constitution", "The Declaration of Independence", "The Bill of Rights", "The Emancipation Proclamation"],
    answer: "The U.S. Constitution",
    explanation: "The U.S. Constitution was written in 1787."
  },
  {
    id: 83,
    category: "American History",
    question: "The Federalist Papers supported the passage of the U.S. Constitution. Name one of the writers.",
    options: ["James Madison", "Thomas Jefferson", "George Washington", "Abraham Lincoln"],
    answer: "James Madison",
    explanation: "Other accepted answers are Alexander Hamilton, John Jay, or Publius."
  },
  {
    id: 84,
    category: "American History",
    question: "Why were the Federalist Papers important?",
    options: ["They helped people understand and support the Constitution", "They declared independence from Britain", "They ended the Civil War", "They created the first political parties"],
    answer: "They helped people understand and support the Constitution",
    explanation: "The Federalist Papers supported the passage of the U.S. Constitution."
  },
  {
    id: 85,
    category: "American History",
    question: "Benjamin Franklin is famous for many things. Name one.",
    options: ["He was the first Postmaster General of the United States", "He was the first President", "He wrote the Constitution alone", "He was the first Chief Justice"],
    answer: "He was the first Postmaster General of the United States",
    explanation: "Other accepted answers: founded the first free public libraries, helped write the Declaration of Independence, inventor, or U.S. diplomat."
  },
  {
    id: 86,
    category: "American History",
    question: "George Washington is famous for many things. Name one.",
    options: ["He was the first President of the United States", "He wrote the Declaration of Independence", "He was the 16th President", "He purchased Louisiana"],
    answer: "He was the first President of the United States",
    explanation: "Other accepted answers: Father of Our Country, General of the Continental Army, or President of the Constitutional Convention."
  },
  {
    id: 87,
    category: "American History",
    question: "Thomas Jefferson is famous for many things. Name one.",
    options: ["He wrote the Declaration of Independence", "He was the first President", "He led the Union during the Civil War", "He was the first Chief Justice"],
    answer: "He wrote the Declaration of Independence",
    explanation: "Other accepted answers include third President, first Secretary of State, and the Louisiana Purchase."
  },
  {
    id: 88,
    category: "American History",
    question: "James Madison is famous for many things. Name one.",
    options: ["He is known as the Father of the Constitution", "He was the first President", "He wrote the Declaration of Independence", "He ended World War II"],
    answer: "He is known as the Father of the Constitution",
    explanation: "Other accepted answers include fourth President, President during the War of 1812, and writer of the Federalist Papers."
  },
  {
    id: 89,
    category: "American History",
    question: "Alexander Hamilton is famous for many things. Name one.",
    options: ["He was the first Secretary of the Treasury", "He was the first President", "He wrote the Emancipation Proclamation", "He was Chief Justice"],
    answer: "He was the first Secretary of the Treasury",
    explanation: "Other accepted answers include writer of the Federalist Papers and helping establish the First Bank of the United States."
  },
  {
    id: 90,
    category: "American History",
    question: "What territory did the United States buy from France in 1803?",
    options: ["Louisiana Territory", "Florida", "Alaska", "Texas"],
    answer: "Louisiana Territory",
    explanation: "The United States purchased the Louisiana Territory from France in 1803."
  },
  {
    id: 91,
    category: "American History",
    question: "Name one war fought by the United States in the 1800s.",
    options: ["The War of 1812", "World War I", "World War II", "The Korean War"],
    answer: "The War of 1812",
    explanation: "Other accepted answers include the Mexican-American War, Civil War, and Spanish-American War."
  },
  {
    id: 92,
    category: "American History",
    question: "Name the U.S. war between the North and the South.",
    options: ["The Civil War", "The American Revolution", "World War I", "The War of 1812"],
    answer: "The Civil War",
    explanation: "The Civil War was fought between the Union (North) and the Confederacy (South)."
  },
  {
    id: 93,
    category: "American History",
    question: "The Civil War had many important events. Name one.",
    options: ["The Battle of Gettysburg", "The Boston Tea Party", "The Louisiana Purchase", "The Battle of Yorktown"],
    answer: "The Battle of Gettysburg",
    explanation: "Other accepted answers include Fort Sumter, the Emancipation Proclamation, Vicksburg, Sherman's March, Appomattox, Antietam, and Lincoln's assassination."
  },
  {
    id: 94,
    category: "American History",
    question: "Abraham Lincoln is famous for many things. Name one.",
    options: ["He freed the slaves", "He wrote the Declaration of Independence", "He was the first President", "He purchased Louisiana"],
    answer: "He freed the slaves",
    explanation: "Other accepted answers include preserving the Union, leading the country during the Civil War, being the 16th President, and delivering the Gettysburg Address."
  },
  {
    id: 95,
    category: "American History",
    question: "What did the Emancipation Proclamation do?",
    options: ["Freed the slaves in the Confederacy", "Created the U.S. Constitution", "Ended the American Revolution", "Gave women the right to vote"],
    answer: "Freed the slaves in the Confederacy",
    explanation: "The Emancipation Proclamation declared enslaved people in the Confederate states to be free."
  },
  {
    id: 96,
    category: "American History",
    question: "What U.S. war ended slavery?",
    options: ["The Civil War", "World War I", "The War of 1812", "The American Revolution"],
    answer: "The Civil War",
    explanation: "The Civil War led to the end of slavery in the United States."
  },
  {
    id: 97,
    category: "American History",
    question: "What amendment says all persons born or naturalized in the United States, and subject to the jurisdiction thereof, are U.S. citizens?",
    options: ["The 14th Amendment", "The 1st Amendment", "The 10th Amendment", "The 19th Amendment"],
    answer: "The 14th Amendment",
    explanation: "The 14th Amendment establishes birthright citizenship under its terms and protects equal rights."
  },
  {
    id: 98,
    category: "American History",
    question: "When did all men get the right to vote?",
    options: ["After the Civil War", "After World War I", "In 1920", "In 1776"],
    answer: "After the Civil War",
    explanation: "The 15th Amendment, ratified in 1870 during Reconstruction, prohibited denying voting rights based on race, color, or previous condition of servitude."
  },
  {
    id: 99,
    category: "American History",
    question: "Name one leader of the women's rights movement in the 1800s.",
    options: ["Susan B. Anthony", "Eleanor Roosevelt", "Rosa Parks", "Harriet Beecher Stowe"],
    answer: "Susan B. Anthony",
    explanation: "Other accepted answers include Elizabeth Cady Stanton, Sojourner Truth, Harriet Tubman, Lucretia Mott, and Lucy Stone."
  },
  {
    id: 100,
    category: "American History",
    question: "Name one war fought by the United States in the 1900s.",
    options: ["World War II", "The American Revolution", "The Civil War", "The War of 1812"],
    answer: "World War II",
    explanation: "Other accepted answers include World War I, Korean War, Vietnam War, and Persian Gulf War."
  },
  {
    id: 101,
    category: "American History",
    question: "Why did the United States enter World War I?",
    options: ["Germany attacked U.S. civilian ships", "Japan attacked Pearl Harbor", "The Soviet Union invaded the United States", "The United States wanted to buy Alaska"],
    answer: "Germany attacked U.S. civilian ships",
    explanation: "Other accepted answers include supporting the Allied Powers or opposing the Central Powers."
  },
  {
    id: 102,
    category: "American History",
    question: "When did all women get the right to vote?",
    options: ["1920", "1776", "1865", "1945"],
    answer: "1920",
    explanation: "The 19th Amendment, ratified in 1920, prohibited denying the right to vote based on sex."
  },
  {
    id: 103,
    category: "American History",
    question: "What was the Great Depression?",
    options: ["The longest economic recession in modern history", "A war between the North and South", "A period of independence from Britain", "A constitutional amendment"],
    answer: "The longest economic recession in modern history",
    explanation: "The Great Depression was a severe and prolonged economic crisis."
  },
  {
    id: 104,
    category: "American History",
    question: "When did the Great Depression start?",
    options: ["1929", "1914", "1776", "1945"],
    answer: "1929",
    explanation: "The Great Depression began after the stock market crash of 1929."
  },
  {
    id: 105,
    category: "American History",
    question: "Who was president during the Great Depression and World War II?",
    options: ["Franklin Roosevelt", "Abraham Lincoln", "George Washington", "John F. Kennedy"],
    answer: "Franklin Roosevelt",
    explanation: "Franklin D. Roosevelt was President during most of the Great Depression and World War II."
  },
  {
    id: 106,
    category: "American History",
    question: "Why did the United States enter World War II?",
    options: ["Japan attacked Pearl Harbor", "Germany attacked U.S. ships in World War I", "The Boston Tea Party", "The Civil War began"],
    answer: "Japan attacked Pearl Harbor",
    explanation: "Other accepted answers include supporting the Allied Powers or opposing the Axis Powers."
  },
  {
    id: 107,
    category: "American History",
    question: "Dwight Eisenhower is famous for many things. Name one.",
    options: ["He was a general during World War II", "He wrote the Declaration of Independence", "He was the first President", "He led the Civil War"],
    answer: "He was a general during World War II",
    explanation: "Other accepted answers include being the 34th President, serving during the Korean War, and signing the Federal-Aid Highway Act of 1956."
  },
  {
    id: 108,
    category: "American History",
    question: "Who was the United States' main rival during the Cold War?",
    options: ["The Soviet Union", "Canada", "Mexico", "Japan"],
    answer: "The Soviet Union",
    explanation: "The Soviet Union (USSR) was the main rival of the United States during the Cold War. Russia is also an accepted answer."
  },
  {
    id: 109,
    category: "American History",
    question: "During the Cold War, what was one main concern of the United States?",
    options: ["Communism", "The Louisiana Purchase", "The American Revolution", "The Great Depression"],
    answer: "Communism",
    explanation: "Another accepted answer is nuclear war."
  },
  {
    id: 110,
    category: "American History",
    question: "Why did the United States enter the Korean War?",
    options: ["To stop the spread of communism", "To gain independence from Britain", "To purchase territory", "To end the Civil War"],
    answer: "To stop the spread of communism",
    explanation: "The United States intervened in the Korean War to help stop the spread of communism."
  },
  {
    id: 111,
    category: "American History",
    question: "Why did the United States enter the Vietnam War?",
    options: ["To stop the spread of communism", "To gain independence from Britain", "To purchase Alaska", "To end World War II"],
    answer: "To stop the spread of communism",
    explanation: "The United States entered the Vietnam War as part of its effort to contain communism."
  },
  {
    id: 112,
    category: "American History",
    question: "What did the civil rights movement do?",
    options: ["Fought to end racial discrimination", "Created the Constitution", "Started the American Revolution", "Purchased Louisiana"],
    answer: "Fought to end racial discrimination",
    explanation: "The civil rights movement worked to end racial discrimination and secure equal rights."
  },
  {
    id: 113,
    category: "American History",
    question: "Martin Luther King, Jr. is famous for many things. Name one.",
    options: ["He fought for civil rights", "He was the first President", "He wrote the Constitution", "He was a Supreme Court Chief Justice"],
    answer: "He fought for civil rights",
    explanation: "He also worked for equality for all Americans."
  },
  {
    id: 114,
    category: "American History",
    question: "Why did the United States enter the Persian Gulf War?",
    options: ["To force the Iraqi military from Kuwait", "To gain independence from Britain", "To stop the American Civil War", "To purchase the Louisiana Territory"],
    answer: "To force the Iraqi military from Kuwait",
    explanation: "The United States joined a coalition to remove Iraqi forces from Kuwait."
  },
  {
    id: 115,
    category: "American History",
    question: "What major event happened on September 11, 2001 in the United States?",
    options: ["Terrorists attacked the United States", "The United States declared independence", "The Civil War ended", "The Constitution was signed"],
    answer: "Terrorists attacked the United States",
    explanation: "Terrorists carried out attacks in the United States on September 11, 2001."
  },
  {
    id: 116,
    category: "American History",
    question: "Name one U.S. military conflict after the September 11, 2001 attacks.",
    options: ["War in Afghanistan", "The American Revolution", "The War of 1812", "The Civil War"],
    answer: "War in Afghanistan",
    explanation: "Other accepted answers include the Global War on Terror and the War in Iraq."
  },
  {
    id: 117,
    category: "American History",
    question: "Name one American Indian tribe in the United States.",
    options: ["Cherokee", "Vikings", "Romans", "Aztecs"],
    answer: "Cherokee",
    explanation: "Other accepted answers include Apache, Navajo, Sioux, Choctaw, Cheyenne, Seminole, and many others."
  },
  {
    id: 118,
    category: "American History",
    question: "Name one example of an American innovation.",
    options: ["The airplane", "The printing press", "The compass", "Gunpowder"],
    answer: "The airplane",
    explanation: "Other accepted answers include the light bulb, automobile, skyscrapers, assembly line, landing on the moon, and integrated circuit."
  },
  {
    id: 119,
    category: "Symbols and Holidays",
    question: "What is the capital of the United States?",
    options: ["Washington, D.C.", "New York City", "Los Angeles", "Chicago"],
    answer: "Washington, D.C.",
    explanation: "Washington, D.C. is the capital of the United States."
  },
  {
    id: 120,
    category: "Symbols and Holidays",
    question: "Where is the Statue of Liberty?",
    options: ["New York Harbor", "Washington, D.C.", "Boston Harbor", "Los Angeles"],
    answer: "New York Harbor",
    explanation: "The Statue of Liberty is on Liberty Island in New York Harbor. New Jersey, near New York City, and the Hudson River are also accepted."
  },
  {
    id: 121,
    category: "Symbols and Holidays",
    question: "Why does the flag have 13 stripes?",
    options: ["Because there were 13 original colonies", "Because there are 13 states", "Because there were 13 presidents", "Because the Constitution has 13 articles"],
    answer: "Because there were 13 original colonies",
    explanation: "The 13 stripes represent the original 13 colonies."
  },
  {
    id: 122,
    category: "Symbols and Holidays",
    question: "Why does the flag have 50 stars?",
    options: ["One star for each state", "One star for each President", "One star for each original colony", "One star for each branch of government"],
    answer: "One star for each state",
    explanation: "Each star represents one of the 50 states."
  },
  {
    id: 123,
    category: "Symbols and Holidays",
    question: "What is the name of the national anthem?",
    options: ["The Star-Spangled Banner", "America the Beautiful", "God Bless America", "My Country, 'Tis of Thee"],
    answer: "The Star-Spangled Banner",
    explanation: "The Star-Spangled Banner is the national anthem of the United States."
  },
  {
    id: 124,
    category: "Symbols and Holidays",
    question: "The Nation's first motto was 'E Pluribus Unum.' What does that mean?",
    options: ["Out of many, one", "In God We Trust", "Liberty and justice for all", "Life, liberty, and happiness"],
    answer: "Out of many, one",
    explanation: "E Pluribus Unum means 'Out of many, one.'"
  },
  {
    id: 125,
    category: "Symbols and Holidays",
    question: "What is Independence Day?",
    options: ["A holiday to celebrate U.S. independence from Britain", "A holiday to honor veterans", "A holiday to honor fallen soldiers", "A holiday to celebrate the Constitution"],
    answer: "A holiday to celebrate U.S. independence from Britain",
    explanation: "Independence Day is celebrated on July 4. It is also known as the country's birthday."
  },
  {
    id: 126,
    category: "Symbols and Holidays",
    question: "Name three national U.S. holidays.",
    options: ["New Year's Day, Independence Day, and Thanksgiving", "Halloween, Valentine's Day, and Mother's Day", "Election Day, Flag Day, and Groundhog Day", "Cinco de Mayo, Easter, and Father's Day"],
    answer: "New Year's Day, Independence Day, and Thanksgiving",
    explanation: "Other accepted answers include Martin Luther King, Jr. Day, Presidents Day, Memorial Day, Juneteenth, Labor Day, Columbus Day, Veterans Day, and Christmas Day. Name three."
  },
  {
    id: 127,
    category: "Symbols and Holidays",
    question: "What is Memorial Day?",
    options: ["A holiday to honor soldiers who died in military service", "A holiday to honor all current government workers", "A holiday celebrating independence", "A holiday to honor the President"],
    answer: "A holiday to honor soldiers who died in military service",
    explanation: "Memorial Day honors members of the U.S. military who died while serving."
  },
  {
    id: 128,
    category: "Symbols and Holidays",
    question: "What is Veterans Day?",
    options: ["A holiday to honor people who have served in the U.S. military", "A holiday to honor only soldiers who died", "A holiday celebrating independence", "A holiday honoring the Constitution"],
    answer: "A holiday to honor people who have served in the U.S. military",
    explanation: "Veterans Day honors people who have served in the U.S. military."
  },

  
];

export default questions;

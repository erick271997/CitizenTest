import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import {
  doc,
  getDoc,
  getFirestore,
  setDoc,
  serverTimestamp
} from "firebase/firestore";
import { auth } from "../Cofig/Config";
import "../Stalyes/Study.css";

const db = getFirestore(auth.app);
const LOCAL_STORAGE_KEY = "completed_study_lessons";

const categories = [
  "All Topics",
  "American Government",
  "American History",
  "Rights and Responsibilities",
  "Symbols and Holidays"
];

const lessons = [
  {
    id: 1,
    category: "American Government",
    number: "01",
    icon: "🏛️",
    title: "The Constitution",
    description:
      "Learn about the supreme law of the United States and how it organizes the government.",
    duration: "5 min",
    content: [
      {
        heading: "What is the Constitution?",
        text: "The Constitution is the supreme law of the United States. It establishes the national government and defines its powers."
      },
      {
        heading: "Why is it important?",
        text: "It establishes the structure of government, protects individual rights and limits government power."
      },
      {
        heading: "Remember",
        text: "The Constitution is the foundation of the United States government."
      }
    ]
  },
  {
    id: 2,
    category: "American Government",
    number: "02",
    icon: "⚖️",
    title: "Branches of Government",
    description:
      "Understand the three branches of government and their responsibilities.",
    duration: "6 min",
    content: [
      {
        heading: "Legislative Branch",
        text: "Congress makes federal laws. It consists of the Senate and the House of Representatives."
      },
      {
        heading: "Executive Branch",
        text: "The President leads the executive branch and enforces federal laws."
      },
      {
        heading: "Judicial Branch",
        text: "The federal courts interpret laws. The Supreme Court is the highest court in the United States."
      }
    ]
  },
  {
    id: 3,
    category: "American Government",
    number: "03",
    icon: "🇺🇸",
    title: "The U.S. Government",
    description:
      "Discover the role of the President, Congress and the Supreme Court.",
    duration: "7 min",
    content: [
      {
        heading: "The President",
        text: "The President is the head of the executive branch and serves as Commander in Chief."
      },
      {
        heading: "Congress",
        text: "Congress is responsible for making federal laws."
      },
      {
        heading: "The Supreme Court",
        text: "The Supreme Court is the highest court in the United States."
      }
    ]
  },
  {
    id: 4,
    category: "American History",
    number: "04",
    icon: "📜",
    title: "American Independence",
    description:
      "Learn about the Declaration of Independence and the founding of the country.",
    duration: "6 min",
    content: [
      {
        heading: "July 4, 1776",
        text: "The Declaration of Independence was adopted on July 4, 1776."
      },
      {
        heading: "Thomas Jefferson",
        text: "Thomas Jefferson was the principal author of the Declaration of Independence."
      },
      {
        heading: "What did it do?",
        text: "It declared that the American colonies were free from British rule."
      }
    ]
  },
  {
    id: 5,
    category: "American History",
    number: "05",
    icon: "📖",
    title: "Important Historical Events",
    description:
      "Explore important events that shaped the history of the United States.",
    duration: "8 min",
    content: [
      {
        heading: "The American Revolution",
        text: "The American Revolution led to the independence of the thirteen colonies from Great Britain."
      },
      {
        heading: "The Civil War",
        text: "The Civil War was fought between the Union and the Confederacy."
      },
      {
        heading: "The Emancipation Proclamation",
        text: "President Abraham Lincoln issued the Emancipation Proclamation during the Civil War."
      }
    ]
  },
  {
    id: 6,
    category: "Rights and Responsibilities",
    number: "06",
    icon: "🗳️",
    title: "Rights and Freedoms",
    description:
      "Discover important freedoms protected by the U.S. Constitution.",
    duration: "5 min",
    content: [
      {
        heading: "Freedom of speech",
        text: "The First Amendment protects freedom of speech."
      },
      {
        heading: "Freedom of religion",
        text: "People have the freedom to practice a religion or not practice a religion."
      },
      {
        heading: "Other freedoms",
        text: "The First Amendment also protects freedom of the press, assembly and petition."
      }
    ]
  },
  {
    id: 7,
    category: "Rights and Responsibilities",
    number: "07",
    icon: "🤝",
    title: "Responsibilities of Citizens",
    description:
      "Understand the responsibilities of citizens in a democratic society.",
    duration: "5 min",
    content: [
      {
        heading: "Voting",
        text: "Citizens can vote in federal, state and local elections when eligible."
      },
      {
        heading: "Jury service",
        text: "Citizens may be called to serve on a jury."
      },
      {
        heading: "Participation",
        text: "Citizens can participate in their communities and stay informed about public issues."
      }
    ]
  },
  {
    id: 8,
    category: "Symbols and Holidays",
    number: "08",
    icon: "🦅",
    title: "American Symbols",
    description:
      "Learn about the flag, national anthem and other symbols of the United States.",
    duration: "5 min",
    content: [
      {
        heading: "The American Flag",
        text: "The flag has 50 stars representing the 50 states and 13 stripes representing the original 13 colonies."
      },
      {
        heading: "The National Anthem",
        text: "The national anthem of the United States is The Star-Spangled Banner."
      },
      {
        heading: "The Bald Eagle",
        text: "The bald eagle is the national bird and a national symbol of the United States."
      }
    ]
  },
  {
    id: 9,
    category: "Symbols and Holidays",
    number: "09",
    icon: "🎆",
    title: "National Holidays",
    description:
      "Discover important national holidays celebrated in the United States.",
    duration: "4 min",
    content: [
      {
        heading: "Independence Day",
        text: "Independence Day is celebrated on July 4."
      },
      {
        heading: "Memorial Day",
        text: "Memorial Day honors military personnel who died while serving in the U.S. military."
      },
      {
        heading: "Veterans Day",
        text: "Veterans Day honors people who have served in the U.S. armed forces."
      }
    ]
  }
];

function getLocalCompleted() {
  try {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function Study() {
  const [activeCategory, setActiveCategory] = useState("All Topics");
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [completedLessons, setCompletedLessons] = useState(getLocalCompleted);
  const [user, setUser] = useState(null);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);

      if (!currentUser) {
        const local = getLocalCompleted();
        setCompletedLessons(local);
        setStatusMessage("Guest mode: progress is saved on this device.");
        return;
      }

      try {
        const ref = doc(db, "users", currentUser.uid, "progress", "study");
        const snap = await getDoc(ref);

        if (snap.exists()) {
          const data = snap.data();
          const list = Array.isArray(data.completedLessons)
            ? data.completedLessons
            : [];
          setCompletedLessons(list);
          setStatusMessage(`Synced with account (${list.length}/${lessons.length})`);
        } else {
          setStatusMessage("No saved study progress yet.");
        }
      } catch (error) {
        console.error("Error loading study progress:", error);
        setStatusMessage(
          `Could not load cloud progress (${error.code || "error"}).`
        );
      }
    });

    return () => unsubscribe();
  }, []);

  const filteredLessons =
    activeCategory === "All Topics"
      ? lessons
      : lessons.filter((lesson) => lesson.category === activeCategory);

  const openLesson = (lesson) => {
    setSelectedLesson(lesson);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const markAsCompleted = async () => {
    if (!selectedLesson) return;

    const alreadyCompleted = completedLessons.includes(selectedLesson.id);
    const updatedLessons = alreadyCompleted
      ? completedLessons
      : [...completedLessons, selectedLesson.id];

    setCompletedLessons(updatedLessons);

    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedLessons));
    } catch {
      console.error("Could not save progress locally");
    }

    if (user) {
      setSaving(true);
      try {
        const ref = doc(db, "users", user.uid, "progress", "study");
        await setDoc(
          ref,
          {
            completedLessons: updatedLessons,
            totalLessons: lessons.length,
            updatedAt: serverTimestamp()
          },
          { merge: true }
        );
        setStatusMessage(`Saved to account (${updatedLessons.length}/${lessons.length})`);
      } catch (error) {
        console.error("Error saving study progress:", error);
        setStatusMessage(
          `Saved locally, but cloud save failed (${error.code || "error"}).`
        );
      } finally {
        setSaving(false);
      }
    } else {
      setStatusMessage(`Saved on this device (${updatedLessons.length}/${lessons.length})`);
    }

    setSelectedLesson(null);
  };

  if (selectedLesson) {
    const isCompleted = completedLessons.includes(selectedLesson.id);

    return (
      <main className="study-page">
        <div className="study-container">
          <button
            className="study-back-button"
            onClick={() => setSelectedLesson(null)}
          >
            ← Back to Study Center
          </button>

          <article className="study-lesson-detail">
            <span className="study-detail-category">
              {selectedLesson.category}
            </span>

            <div className="study-detail-icon">
              {selectedLesson.icon}
            </div>

            <h1>{selectedLesson.title}</h1>

            <p className="study-detail-description">
              {selectedLesson.description}
            </p>

            <div className="study-detail-meta">
              <span>📚 Study lesson</span>
              <span>⏱ {selectedLesson.duration}</span>
            </div>

            <div className="study-content">
              {selectedLesson.content.map((section, index) => (
                <section key={index} className="study-content-section">
                  <h2>{section.heading}</h2>
                  <p>{section.text}</p>
                </section>
              ))}
            </div>

            <div className="study-lesson-footer">
              {isCompleted ? (
                <p className="study-completed-message">
                  ✓ You have completed this lesson.
                </p>
              ) : (
                <button
                  className="study-primary-button"
                  onClick={markAsCompleted}
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Mark as Completed"}
                </button>
              )}
            </div>
          </article>
        </div>
      </main>
    );
  }

  return (
    <main className="study-page">
      <div className="study-container">
        <header className="study-header">
          <span className="study-eyebrow">
            YOUR LEARNING JOURNEY
          </span>

          <h1>Study Center</h1>

          <p>
            Learn about American history, government and
            citizenship with simple study lessons.
          </p>

          {statusMessage && (
            <p className="study-status-message">
              {statusMessage}
            </p>
          )}
        </header>

        <section className="study-stats">
          <div className="study-stat-card">
            <span className="study-stat-icon">📚</span>
            <div>
              <strong>{lessons.length}</strong>
              <span>Study lessons</span>
            </div>
          </div>

          <div className="study-stat-card">
            <span className="study-stat-icon">✓</span>
            <div>
              <strong>{completedLessons.length}</strong>
              <span>Completed lessons</span>
            </div>
          </div>

          <div className="study-stat-card">
            <span className="study-stat-icon">📈</span>
            <div>
              <strong>
                {Math.round((completedLessons.length / lessons.length) * 100)}%
              </strong>
              <span>Progress</span>
            </div>
          </div>
        </section>

        <section className="study-library">
          <div className="study-library-heading">
            <div>
              <h2>Explore Study Topics</h2>
              <p>Choose a subject and start learning.</p>
            </div>
          </div>

          <div className="study-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={activeCategory === category ? "active" : ""}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="study-grid">
            {filteredLessons.map((lesson) => {
              const completed = completedLessons.includes(lesson.id);

              return (
                <article className="study-card" key={lesson.id}>
                  <div className="study-card-top">
                    <span className="study-card-number">
                      LESSON {lesson.number}
                    </span>

                    {completed && (
                      <span className="study-card-completed">
                        ✓ Completed
                      </span>
                    )}
                  </div>

                  <div className="study-card-icon">
                    {lesson.icon}
                  </div>

                  <span className="study-card-category">
                    {lesson.category}
                  </span>

                  <h3>{lesson.title}</h3>

                  <p>{lesson.description}</p>

                  <div className="study-card-bottom">
                    <span>⏱ {lesson.duration}</span>

                    <button onClick={() => openLesson(lesson)}>
                      {completed ? "Review Lesson →" : "Start Learning →"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredLessons.length === 0 && (
            <p className="study-empty">
              No lessons found in this category.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}

export default Study;
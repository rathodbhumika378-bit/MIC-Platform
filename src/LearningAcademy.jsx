
import React, { useState } from "react";
import "./LearningAcademy.css";

function LearningAcademy({ onBack }) {
  const [activeTab, setActiveTab] = useState("Course Categories");

  const [categories, setCategories] = useState([
    { id: 1, name: "Computer Skills", description: "Basic computer learning" },
    { id: 2, name: "Digital Marketing", description: "Online marketing skills" },
    { id: 3, name: "Technical Skills", description: "Technical training courses" }
  ]);

  const [courses, setCourses] = useState([
    { id: 1, title: "Computer Basics", category: "Computer Skills", videos: 5, lessons: 8 },
    { id: 2, title: "Digital Marketing Basics", category: "Digital Marketing", videos: 4, lessons: 6 }
  ]);

  const [quizzes, setQuizzes] = useState([
    { id: 1, title: "Computer Basics Quiz", course: "Computer Basics", questions: 10 }
  ]);

  const [results] = useState([
    { id: 1, learner: "Rahul Patel", quiz: "Computer Basics Quiz", score: "8/10", status: "Passed" }
  ]);

  const [progress] = useState([
    { id: 1, learner: "Rahul Patel", course: "Computer Basics", progress: 75 }
  ]);

  const [completed] = useState([
    { id: 1, learner: "Amit Shah", course: "Digital Marketing Basics", date: "10 Dec 2026" }
  ]);

  const [certificates] = useState([
    { id: 1, learner: "Amit Shah", course: "Digital Marketing Basics", certificateId: "MIC-CERT-001" }
  ]);

  const [newCategory, setNewCategory] = useState("");
  const [newCourse, setNewCourse] = useState("");
  const [newQuiz, setNewQuiz] = useState("");

  const addCategory = () => {
    if (!newCategory.trim()) return;

    setCategories([
      ...categories,
      {
        id: Date.now(),
        name: newCategory,
        description: "New course category"
      }
    ]);

    setNewCategory("");
  };

  const addCourse = () => {
    if (!newCourse.trim()) return;

    setCourses([
      ...courses,
      {
        id: Date.now(),
        title: newCourse,
        category: categories[0]?.name || "General",
        videos: 0,
        lessons: 0
      }
    ]);

    setNewCourse("");
  };

  const addQuiz = () => {
    if (!newQuiz.trim()) return;

    setQuizzes([
      ...quizzes,
      {
        id: Date.now(),
        title: newQuiz,
        course: courses[0]?.title || "General",
        questions: 0
      }
    ]);

    setNewQuiz("");
  };

  const tabs = [
    "Course Categories",
    "Videos",
    "Lessons",
    "Quizzes",
    "Results",
    "Progress",
    "Completed Courses",
    "Certificates"
  ];

  return (
    <div className="academy-page">

      <div className="academy-header">
        <div>
          <h1>🎓 Learning Academy</h1>
          <p>Manage learning courses, lessons, quizzes and certificates</p>
        </div>
      </div>

      <div className="academy-stats">
        <div className="academy-stat-card">
          <h3>{categories.length}</h3>
          <p>Course Categories</p>
        </div>

        <div className="academy-stat-card">
          <h3>{courses.length}</h3>
          <p>Courses</p>
        </div>

        <div className="academy-stat-card">
          <h3>{quizzes.length}</h3>
          <p>Quizzes</p>
        </div>

        <div className="academy-stat-card">
          <h3>{certificates.length}</h3>
          <p>Certificates</p>
        </div>
      </div>

      <div className="academy-content">

        <div className="academy-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={
                activeTab === tab
                  ? "academy-tab active"
                  : "academy-tab"
              }
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="academy-panel">

          {activeTab === "Course Categories" && (
            <>
              <h2>Course Categories</h2>

              <div className="academy-add-row">
                <input
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="Enter category name"
                />

                <button onClick={addCategory}>
                  + Add Category
                </button>
              </div>

              <div className="academy-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Category Name</th>
                      <th>Description</th>
                    </tr>
                  </thead>

                  <tbody>
                    {categories.map((item) => (
                      <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{item.name}</td>
                        <td>{item.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === "Videos" && (
            <>
              <h2>Videos</h2>
              <p className="academy-info">
                Course videos are managed under each course.
              </p>

              <div className="academy-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Course</th>
                      <th>Video Count</th>
                    </tr>
                  </thead>

                  <tbody>
                    {courses.map((item) => (
                      <tr key={item.id}>
                        <td>{item.title}</td>
                        <td>{item.videos}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === "Lessons" && (
            <>
              <h2>Lessons</h2>

              <div className="academy-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Course</th>
                      <th>Lesson Count</th>
                      <th>Category</th>
                    </tr>
                  </thead>

                  <tbody>
                    {courses.map((item) => (
                      <tr key={item.id}>
                        <td>{item.title}</td>
                        <td>{item.lessons}</td>
                        <td>{item.category}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === "Quizzes" && (
            <>
              <h2>Quizzes</h2>

              <div className="academy-add-row">
                <input
                  value={newQuiz}
                  onChange={(e) => setNewQuiz(e.target.value)}
                  placeholder="Enter quiz title"
                />

                <button onClick={addQuiz}>
                  + Add Quiz
                </button>
              </div>

              <div className="academy-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Quiz Title</th>
                      <th>Course</th>
                      <th>Questions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {quizzes.map((item) => (
                      <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{item.title}</td>
                        <td>{item.course}</td>
                        <td>{item.questions}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === "Results" && (
            <>
              <h2>Quiz Results</h2>

              <div className="academy-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Learner</th>
                      <th>Quiz</th>
                      <th>Score</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {results.map((item) => (
                      <tr key={item.id}>
                        <td>{item.learner}</td>
                        <td>{item.quiz}</td>
                        <td>{item.score}</td>
                        <td>{item.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === "Progress" && (
            <>
              <h2>Learning Progress</h2>

              <div className="academy-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Learner</th>
                      <th>Course</th>
                      <th>Progress</th>
                    </tr>
                  </thead>

                  <tbody>
                    {progress.map((item) => (
                      <tr key={item.id}>
                        <td>{item.learner}</td>
                        <td>{item.course}</td>
                        <td>
                          <div className="academy-progress">
                            <div
                              style={{
                                width: `${item.progress}%`
                              }}
                            />
                          </div>
                          {item.progress}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === "Completed Courses" && (
            <>
              <h2>Completed Courses</h2>

              <div className="academy-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Learner</th>
                      <th>Course</th>
                      <th>Completion Date</th>
                    </tr>
                  </thead>

                  <tbody>
                    {completed.map((item) => (
                      <tr key={item.id}>
                        <td>{item.learner}</td>
                        <td>{item.course}</td>
                        <td>{item.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === "Certificates" && (
            <>
              <h2>Certificates</h2>

              <div className="academy-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Learner</th>
                      <th>Course</th>
                      <th>Certificate ID</th>
                    </tr>
                  </thead>

                  <tbody>
                    {certificates.map((item) => (
                      <tr key={item.id}>
                        <td>{item.learner}</td>
                        <td>{item.course}</td>
                        <td>{item.certificateId}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

        </div>
      </div>

      <div className="academy-bottom-back">
        <button className="academy-back-btn" onClick={onBack}>
          ← Back to Dashboard
        </button>
      </div>

    </div>
  );
}

export default LearningAcademy;

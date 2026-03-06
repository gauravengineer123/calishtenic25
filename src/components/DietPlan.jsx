import React, { useState, useEffect, useRef } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import '../styles/DietPlan.css';

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler);

// RapidAPI Configuration
const RAPID_API_KEY = "c9d38d11aemshb4397bf46ab8258p1969e3jsna6280baca74e";
const EXERCISE_HOST = "exercisedb.p.rapidapi.com";

export default function DietPlan() {
  const [currentStep, setCurrentStep] = useState(1);
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(false);
  const [exercises, setExercises] = useState([]);
  const [targetUsed, setTargetUsed] = useState('');
  
  const [userData, setUserData] = useState({
    gender: '',
    goal: '',
    bodyType: '',
    activity: '',
    currentWeight: 0
  });
  
  const [dietTargets, setDietTargets] = useState({
    calories: 0,
    protein: 0,
    water: 0
  });

  const weightInputRef = useRef(null);

  // Navigation Functions
  const nextStep = (stepNum, value, field) => {
    setUserData(prev => ({ ...prev, [field]: value }));
    setCurrentStep(stepNum);
  };

  const goToStep = (stepNum) => {
    setCurrentStep(stepNum);
  };

  const saveWeight = () => {
    const weight = weightInputRef.current.value;
    if (!weight || Number(weight) <= 0) {
      alert("Please enter valid weight in kg.");
      return;
    }
    setUserData(prev => ({ ...prev, currentWeight: parseFloat(weight) }));
    calculateAndShowResults(parseFloat(weight));
  };

  // Helper Functions
  const formatGoal = (goal) => {
    return goal === "lose" ? "Lose Weight" : "Build Muscle";
  };

  const formatActivity = (act) => {
    return act === "sedentary" ? "Sedentary" : "Active";
  };

  const formatBodyType = (bt) => {
    if (bt === "slim") return "Slim";
    if (bt === "mid") return "Mid";
    return "Full";
  };

  // Diet Calculation
  const calculateDietTargets = (weight, goal, activity, bodyType) => {
    let baseCalories = 2000;
    if (goal === "lose") baseCalories = 1800;
    if (goal === "muscle") baseCalories = 2400;

    if (activity === "active") baseCalories += 200;
    if (bodyType === "full" && goal === "lose") baseCalories -= 150;

    const protein = Math.round(weight * (goal === "muscle" ? 2.0 : 1.6));
    const waterLiters = (weight * 0.035).toFixed(1);

    return {
      calories: baseCalories,
      protein: protein,
      water: waterLiters
    };
  };

  // Fetch Exercises from RapidAPI
  const fetchExercisesForUser = async (goal) => {
    const targetsLose = ["abs", "cardiovascular system"];
    const targetsMuscle = ["chest", "back", "upper legs", "shoulders"];

    const chosenTargets = (goal === "lose") ? targetsLose : targetsMuscle;
    const target = chosenTargets[Math.floor(Math.random() * chosenTargets.length)];

    const url = `https://${EXERCISE_HOST}/exercises/target/${encodeURIComponent(target)}?limit=12&offset=0`;

    const res = await fetch(url, {
      method: "GET",
      headers: {
        "x-rapidapi-key": RAPID_API_KEY,
        "x-rapidapi-host": EXERCISE_HOST
      }
    });

    if (!res.ok) {
      throw new Error("Exercise API failed: " + res.status);
    }

    const data = await res.json();
    const filtered = data.filter(ex => (ex.equipment || "").toLowerCase().includes("body weight"));
    const finalList = (filtered.length >= 6 ? filtered : data).slice(0, 6);

    return {
      targetUsed: target,
      exercises: finalList
    };
  };

  // Calculate and Show Results
  const calculateAndShowResults = async (weight) => {
    setShowResults(true);
    setCurrentStep(0);
    setLoading(true);

    // Calculate diet targets
    const diet = calculateDietTargets(weight, userData.goal, userData.activity, userData.bodyType);
    setDietTargets(diet);

    // Fetch exercises
    try {
      const result = await fetchExercisesForUser(userData.goal);
      setExercises(result.exercises);
      setTargetUsed(result.targetUsed);
    } catch (err) {
      console.error(err);
      setExercises([]);
      setTargetUsed('Error');
    }

    setLoading(false);
  };

  // Weight Graph Data
  const getWeightGraphData = () => {
    const currentWeight = userData.currentWeight;
    let dataPoints = [];

    if (userData.goal === "lose") {
      dataPoints = [
        currentWeight,
        (currentWeight - 1.5).toFixed(1),
        (currentWeight - 3.0).toFixed(1),
        (currentWeight - 4.5).toFixed(1),
        (currentWeight - 6.0).toFixed(1),
      ];
    } else {
      dataPoints = [
        currentWeight,
        (currentWeight + 0.4).toFixed(1),
        (currentWeight + 0.8).toFixed(1),
        (currentWeight + 1.1).toFixed(1),
        (currentWeight + 1.5).toFixed(1),
      ];
    }

    return {
      labels: ['Start', 'Week 2', 'Week 4', 'Week 6', 'Week 8'],
      datasets: [{
        label: 'Weight (kg)',
        data: dataPoints,
        borderColor: '#DF4142',
        backgroundColor: 'rgba(223, 65, 66, 0.12)',
        fill: true,
        tension: 0.35,
        pointRadius: 5,
        pointHoverRadius: 7
      }]
    };
  };

  // Macro Graph Data
  const getMacroGraphData = () => {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const calTrend = days.map((_, i) => Math.round(dietTargets.calories * (0.92 + i * 0.01)));
    const proTrend = days.map((_, i) => Math.round(dietTargets.protein * (0.90 + i * 0.015)));

    return {
      labels: days,
      datasets: [
        {
          label: "Calories (kcal)",
          data: calTrend,
          backgroundColor: 'rgba(223, 65, 66, 0.7)',
        },
        {
          label: "Protein (g)",
          data: proTrend,
          backgroundColor: 'rgba(60, 135, 134, 0.7)',
        }
      ]
    };
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { grid: { color: '#f0f0f0' } },
      x: { grid: { display: false } }
    }
  };

  const macroChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "bottom" }
    },
    scales: {
      y: { grid: { color: '#f0f0f0' } },
      x: { grid: { display: false } }
    }
  };

  return (
    <section className="diet-plan-section">
      <div className="diet-plan-container">
        
        {/* STEP 1 - Gender Selection */}
        <div className={`quiz-step ${currentStep === 1 ? 'active' : ''}`}>
          <h1 className="quiz-title">Who is this plan for?</h1>
          <p className="quiz-subtitle">Select your gender to begin.</p>
          <div className="options-grid">
            <div className="diet-card" onClick={() => nextStep(2, 'male', 'gender')}>
              <img src="/images/man2.webp" className="diet-card-img" alt="male" />
              <div><b>Male</b></div>
            </div>
            <div className="diet-card" onClick={() => nextStep(2, 'female', 'gender')}>
              <img src="/images/GIR.jpeg" className="diet-card-img" alt="Female" />
              <div><b>Female</b></div>
            </div>
          </div>
        </div>

        {/* STEP 2 - Goal Selection */}
        <div className={`quiz-step ${currentStep === 2 ? 'active' : ''}`}>
          <h1 className="quiz-title">What is your main goal?</h1>
          <p className="quiz-subtitle">Choose your objective.</p>
          <div className="options-grid">
            <div className="diet-card" onClick={() => nextStep(3, 'lose', 'goal')}>
              <img src="https://tse1.explicit.bing.net/th/id/OIP.dXjRYO6NijjkwTkvhw14DgAAAA?pid=ImgDet&w=188&h=188&c=7&o=7&rm=3" className="diet-card-img" alt="Lose Weight" />
              <div><b>Lose Weight</b></div>
            </div>
            <div className="diet-card" onClick={() => nextStep(3, 'muscle', 'goal')}>
              <img src="/images/man2.webp" className="diet-card-img" alt="Build Muscle" />
              <div><b>Build Muscle</b></div>
            </div>
          </div>
        </div>

        {/* STEP 3 - Body Type Selection */}
        <div className={`quiz-step ${currentStep === 3 ? 'active' : ''}`}>
          <h1 className="quiz-title">What's your body type?</h1>
          <p className="quiz-subtitle">Select the one that matches you best.</p>
          <div className="options-grid">
            <div className="diet-card" onClick={() => nextStep(4, 'slim', 'bodyType')}>
              <img src="/images/man2.webp" className="diet-card-img" alt="Slim" />
              <div><b>Slim</b></div>
            </div>
            <div className="diet-card" onClick={() => nextStep(4, 'mid', 'bodyType')}>
              <img src="/images/swat.webp" className="diet-card-img" alt="Mid" />
              <div><b>Mid-sized</b></div>
            </div>
            <div className="diet-card" onClick={() => nextStep(4, 'full', 'bodyType')}>
              <img src="/images/food.webp" className="diet-card-img" alt="Full" />
              <div><b>Full-figured</b></div>
            </div>
          </div>
        </div>

        {/* STEP 4 - Activity Level */}
        <div className={`quiz-step ${currentStep === 4 ? 'active' : ''}`}>
          <h1 className="quiz-title">How active are you?</h1>
          <p className="quiz-subtitle">Select your lifestyle.</p>
          <div className="options-grid">
            <div className="diet-card" onClick={() => nextStep(5, 'sedentary', 'activity')}>
              <img src="/images/fat.webp" className="diet-card-img" alt="Sedentary" />
              <div><b>Sedentary</b></div>
            </div>
            <div className="diet-card" onClick={() => nextStep(5, 'active', 'activity')}>
              <img src="/images/slim.webp" className="diet-card-img" alt="Active" />
              <div><b>Active</b></div>
            </div>
          </div>
        </div>

        {/* STEP 5 - Weight Input */}
        <div className={`quiz-step ${currentStep === 5 ? 'active' : ''}`}>
          <h1 className="quiz-title">What is your current weight?</h1>
          <p className="quiz-subtitle">We use this to generate your plan.</p>
          <div className="diet-input-group">
            <input 
              type="number" 
              ref={weightInputRef}
              className="diet-input" 
              placeholder="e.g. 85 (kg)" 
            />
          </div>
          <button className="diet-btn diet-btn-primary" onClick={saveWeight}>Generate Plan</button>
          <button className="diet-btn-back" onClick={() => goToStep(4)}>Back</button>
        </div>

        {/* RESULTS PAGE */}
        <div className={`result-page ${showResults ? 'active' : ''}`}>
          <div className="result-header">
            <h1>Your Plan is Ready</h1>
            <p className="quiz-subtitle">Diet + Calisthenics exercises + graphs generated from your answers.</p>

            <div className="diet-flex-row">
              <span className="diet-tag">
                <i className="fas fa-bullseye"></i> Goal: <b>{formatGoal(userData.goal)}</b>
              </span>
              <span className="diet-tag">
                <i className="fas fa-bolt"></i> Activity: <b>{formatActivity(userData.activity)}</b>
              </span>
              <span className="diet-tag">
                <i className="fas fa-user"></i> Body: <b>{formatBodyType(userData.bodyType)}</b>
              </span>
            </div>
          </div>

          <div className={`loading-box ${loading ? 'active' : ''}`}>
            Generating your plan using RapidAPI... Please wait.
          </div>

          {/* Weight Graph */}
          {showResults && userData.currentWeight > 0 && (
            <div className="graph-container">
              <Line data={getWeightGraphData()} options={chartOptions} />
            </div>
          )}

          {/* Macros Graph */}
          {showResults && dietTargets.calories > 0 && (
            <div className="graph-container">
              <Bar data={getMacroGraphData()} options={macroChartOptions} />
            </div>
          )}

          {/* Diet Plan */}
          <div className="diet-info-section">
            <h3><i className="fas fa-utensils"></i> Your Daily Macro Targets</h3>
            <ul className="diet-list">
              <li>
                <span>Daily Calories</span>
                <span style={{ fontWeight: 'bold', color: '#df4142' }}>{dietTargets.calories} kcal</span>
              </li>
              <li>
                <span>Protein Goal</span>
                <span style={{ fontWeight: 'bold', color: '#df4142' }}>{dietTargets.protein} g</span>
              </li>
              <li>
                <span>Water Intake</span>
                <span style={{ fontWeight: 'bold', color: '#3c8786' }}>{dietTargets.water} Liters</span>
              </li>
            </ul>
          </div>

          {/* Exercise Plan */}
          <div className="diet-info-section">
            <h3><i className="fas fa-dumbbell"></i> Your Calisthenics Workout (Today)</h3>
            <p className="quiz-subtitle" style={{ textAlign: 'left', marginBottom: '0.8rem' }}>
              These exercises are fetched from RapidAPI ExerciseDB (bodyweight focused).
            </p>

            {targetUsed && targetUsed !== 'Error' && (
              <div className="diet-tag" style={{ marginBottom: '0.8rem' }}>
                <i className="fas fa-crosshairs"></i> Target: <b>{targetUsed}</b>
              </div>
            )}

            <div className="exercise-grid">
              {exercises.length > 0 ? (
                exercises.map((ex, idx) => {
                  const name = (ex.name || "Exercise").replaceAll("-", " ");
                  const bodyPart = ex.bodyPart || "-";
                  const equipment = ex.equipment || "-";

                  return (
                    <div key={idx} className="exercise-card">
                      <h4>{idx + 1}. {name.toUpperCase()}</h4>
                      <p><b>Body Part:</b> {bodyPart}</p>
                      <p><b>Equipment:</b> {equipment}</p>
                      <p style={{ marginTop: '0.6rem' }}>
                        <b>Sets:</b> {userData.goal === "muscle" ? "4" : "3"} |{' '}
                        <b>Reps:</b> {userData.goal === "muscle" ? "8-12" : "12-20"} |{' '}
                        <b>Rest:</b> {userData.goal === "muscle" ? "60-90s" : "30-45s"}
                      </p>
                    </div>
                  );
                })
              ) : targetUsed === 'Error' ? (
                <div className="exercise-card">
                  <h4>API Error</h4>
                  <p>RapidAPI key missing / limit exceeded / API not responding.</p>
                  <p><b>Fix:</b> Put your RapidAPI key in the component.</p>
                </div>
              ) : null}
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            <button className="diet-btn diet-btn-primary" onClick={() => window.location.reload()}>
              Start Over
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

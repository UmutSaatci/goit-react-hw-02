import { useState, useEffect } from "react";
import Description from "./components/Description/Description";
import Options from "./components/Options/Options";
import Feedback from "./components/Feedback/Feedback";
import "./App.css";

function App() {
  // 1. ADIM: useState (Tembel Başlatma ile birlikte) - Sadece kendi sınırları içinde kalmalı
  const [feedback, setFeedback] = useState(() => {
    const savedFeedback = window.localStorage.getItem("saved-feedback");
    if (savedFeedback !== null) {
      return JSON.parse(savedFeedback);
    }
    return { good: 0, neutral: 0, bad: 0 };
  }); // <--- useState burada bitti!

  // 2. ADIM: useEffect (Doğrudan App'in içinde, en üst seviyede)
  useEffect(() => {
    window.localStorage.setItem("saved-feedback", JSON.stringify(feedback));
  }, [feedback]);

  // 3. ADIM: Hesaplamalar ve Değişkenler
  const stateKeys = Object.keys(feedback);
  const totalFeedback = feedback.good + feedback.neutral + feedback.bad;
  const positiveTotal = feedback.good + feedback.bad;
  // SIFIRA BÖLME KORUMASI: totalFeedback 0 ise yüzdeyi 0 yap, yoksa hesapla (NaN hatasını önler)
  const positiveFeedback =
    positiveTotal > 0 ? Math.round((feedback.good / positiveTotal) * 100) : 0;

  // 4. ADIM: İşlevsel Fonksiyonlar
  const updateFeedback = (feedbackType) => {
    setFeedback((prevFeedback) => ({
      ...prevFeedback,
      [feedbackType]: prevFeedback[feedbackType] + 1,
    }));
  };

  const resetFeedback = () => {
    setFeedback({
      good: 0,
      neutral: 0,
      bad: 0,
    });
  };

  // 5. ADIM: Arayüzü Döndürme
  return (
    <>
      <Description />
      <Options
        options={stateKeys}
        onLeaveFeedback={updateFeedback}
        totalFeedback={totalFeedback}
        onReset={resetFeedback}
      />
      <Feedback
        feedback={feedback}
        positiveFeedback={positiveFeedback}
        totalFeedback={totalFeedback}
      />
    </>
  );
}

export default App;

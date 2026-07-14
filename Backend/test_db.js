import mongoose from "mongoose";
import { Interview } from "./src/models/interview.model.js";

async function fetchInterviews() {
  try {
    await mongoose.connect("mongodb://localhost:27017/interviewtalent");
    const interviews = await Interview.find().sort({ createdAt: -1 }).limit(1);
    
    if (interviews.length === 0) {
      console.log("No interviews found.");
    } else {
      const latest = interviews[0];
      console.log(`=== Interview ID: ${latest._id} ===`);
      console.log(`User Email: ${latest.user.email}`);
      console.log(`Type: ${latest.interviewType}, Role: ${latest.jobRole}, Score: ${latest.performanceScore}`);
      console.log("-----------------------------------------");
      latest.questions.forEach((q, idx) => {
        console.log(`\nQ${idx + 1}: ${q.question}`);
        console.log(`Your Answer: ${q.answer}`);
        console.log(`AI Feedback: ${q.feedbackRating} - ${q.feedback}`);
      });
    }
  } catch (err) {
    console.error(err);
  } finally {
    process.exit(0);
  }
}

fetchInterviews();

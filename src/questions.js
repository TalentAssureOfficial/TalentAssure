import { collection, addDoc } from "firebase/firestore";
import { db } from "./firebase/firebaseConfig";

const accountantQuestions = [

/* ================= FOUNDATION (15) ================= */

{
role:"ACCOUNTANT",layer:"FOUNDATION",type:"MCQ",
question:"GSTIN consists of how many digits?",
options:["10","12","15","18"],
correctAnswerIndex:2
},
{
role:"ACCOUNTANT",layer:"FOUNDATION",type:"MCQ",
question:"Purchase account is?",
options:["Debit","Credit"],
correctAnswerIndex:0
},
{
role:"ACCOUNTANT",layer:"FOUNDATION",type:"MCQ",
question:"Sales account nature is?",
options:["Asset","Liability","Income","Expense"],
correctAnswerIndex:2
},
{
role:"ACCOUNTANT",layer:"FOUNDATION",type:"MCQ",
question:"Which tax is indirect?",
options:["Income Tax","GST","TDS","Corporate"],
correctAnswerIndex:2
},
{
role:"ACCOUNTANT",layer:"FOUNDATION",type:"MCQ",
question:"Ledger is used for?",
options:["Posting","Summary","Recording","Tax"],
correctAnswerIndex:1
},
{
role:"ACCOUNTANT",layer:"FOUNDATION",type:"MCQ",
question:"Trial balance checks?",
options:["Profit","Error","Balance","Tax"],
correctAnswerIndex:2
},
{
role:"ACCOUNTANT",layer:"FOUNDATION",type:"MCQ",
question:"Input GST is?",
options:["Expense","Asset","Liability","Income"],
correctAnswerIndex:1
},
{
role:"ACCOUNTANT",layer:"FOUNDATION",type:"MCQ",
question:"Output GST is?",
options:["Asset","Liability","Expense","Income"],
correctAnswerIndex:1
},
{
role:"ACCOUNTANT",layer:"FOUNDATION",type:"MCQ",
question:"Journal records?",
options:["Ledger","Transactions","Reports","GST"],
correctAnswerIndex:1
},
{
role:"ACCOUNTANT",layer:"FOUNDATION",type:"MCQ",
question:"Debit means?",
options:["Increase asset","Decrease asset","Profit","Loss"],
correctAnswerIndex:0
},
{
role:"ACCOUNTANT",layer:"FOUNDATION",type:"MCQ",
question:"Credit means?",
options:["Increase liability","Decrease liability","Expense","Asset"],
correctAnswerIndex:0
},
{
role:"ACCOUNTANT",layer:"FOUNDATION",type:"MCQ",
question:"Which book records cash?",
options:["Cash book","Ledger","Journal","Trial"],
correctAnswerIndex:0
},
{
role:"ACCOUNTANT",layer:"FOUNDATION",type:"MCQ",
question:"GST return filed?",
options:["Monthly","Yearly","Weekly","Daily"],
correctAnswerIndex:0
},
{
role:"ACCOUNTANT",layer:"FOUNDATION",type:"MCQ",
question:"Expense account nature?",
options:["Asset","Expense","Income","Liability"],
correctAnswerIndex:1
},
{
role:"ACCOUNTANT",layer:"FOUNDATION",type:"MCQ",
question:"Capital account is?",
options:["Asset","Liability","Income","Expense"],
correctAnswerIndex:1
},

/* ================= INTERMEDIATE (10) ================= */

{
role:"ACCOUNTANT",layer:"INTERMEDIATE",type:"REASON",
question:"Why trial balance is prepared?",
correctAnswer:"To check accounting accuracy"
},
{
role:"ACCOUNTANT",layer:"INTERMEDIATE",type:"REASON",
question:"Why GST credit is important?",
correctAnswer:"To reduce tax burden"
},
{
role:"ACCOUNTANT",layer:"INTERMEDIATE",type:"REASON",
question:"Why depreciation is charged?",
correctAnswer:"To allocate cost over time"
},
{
role:"ACCOUNTANT",layer:"INTERMEDIATE",type:"REASON",
question:"Why ledger is maintained?",
correctAnswer:"To track account balances"
},
{
role:"ACCOUNTANT",layer:"INTERMEDIATE",type:"REASON",
question:"Why audit is required?",
correctAnswer:"To verify financial accuracy"
},
{
role:"ACCOUNTANT",layer:"INTERMEDIATE",type:"REASON",
question:"Why invoice is needed?",
correctAnswer:"To record sales legally"
},
{
role:"ACCOUNTANT",layer:"INTERMEDIATE",type:"REASON",
question:"Why GST is applied?",
correctAnswer:"To collect indirect tax"
},
{
role:"ACCOUNTANT",layer:"INTERMEDIATE",type:"REASON",
question:"Why reconciliation is done?",
correctAnswer:"To match accounts"
},
{
role:"ACCOUNTANT",layer:"INTERMEDIATE",type:"REASON",
question:"Why journal entries made?",
correctAnswer:"To record transactions"
},
{
role:"ACCOUNTANT",layer:"INTERMEDIATE",type:"REASON",
question:"Why closing stock valued?",
correctAnswer:"To calculate profit"
},

/* ================= PART A ================= */

{
role:"ACCOUNTANT",layer:"PART_A",type:"ERROR",
question:"Find error in invoice",
document:{
invoiceNo:"INV001",
date:"12-03-2024",
customer:"ABC Traders",
items:[
{name:"Laptop",qty:1,price:50000},
{name:"Mouse",qty:2,price:500}
],
subtotal:51000,
gstRate:"12%",
gstAmount:6120,
total:57120
},
correctError:"GST should be 18%"
},

{
role:"ACCOUNTANT",layer:"PART_A",type:"ERROR",
question:"Find error in purchase bill",
document:{amount:10000,gstRate:"18%",gstAmount:1500,total:11500},
correctError:"GST amount incorrect"
},

{
role:"ACCOUNTANT",layer:"PART_A",type:"ERROR",
question:"Find mismatch in ledger",
document:{debit:5000,credit:3000,balance:2500},
correctError:"Balance incorrect"
},

{
role:"ACCOUNTANT",layer:"PART_A",type:"ERROR",
question:"Find error in GST invoice",
document:{amount:2000,gst:360,total:2200},
correctError:"Total incorrect"
},

{
role:"ACCOUNTANT",layer:"PART_A",type:"ERROR",
question:"Find error in sales entry",
document:{sales:5000,gst:900,total:5800},
correctError:"Total incorrect"
},

{
role:"ACCOUNTANT",layer:"PART_A",type:"ERROR",
question:"Find error in bill",
document:{amount:1500,gstRate:"5%",gstAmount:75,total:1575},
correctError:"GST incorrect"
},

{
role:"ACCOUNTANT",layer:"PART_A",type:"ERROR",
question:"Find mismatch in trial balance",
document:{debitTotal:10000,creditTotal:9500},
correctError:"Mismatch"
},

{
role:"ACCOUNTANT",layer:"PART_A",type:"ERROR",
question:"Find error in invoice calculation",
document:{amount:800,gst:144,total:950},
correctError:"Total incorrect"
},

{
role:"ACCOUNTANT",layer:"PART_A",type:"ERROR",
question:"Find issue in purchase",
document:{amount:1200,gst:216,total:1416},
correctError:"No error"
},

{
role:"ACCOUNTANT",layer:"PART_A",type:"ERROR",
question:"Find error in GST bill",
document:{amount:3000,gstRate:"18%",gstAmount:500,total:3500},
correctError:"GST incorrect"
},

/* ================= PART B ================= */

{
role:"ACCOUNTANT",layer:"PART_B",type:"PRACTICAL",
question:"Create purchase entry",
expected:{amount:1000,gst:180,total:1180}
},
{
role:"ACCOUNTANT",layer:"PART_B",type:"PRACTICAL",
question:"Create sales entry",
expected:{amount:2000,gst:360,total:2360}
},
{
role:"ACCOUNTANT",layer:"PART_B",type:"PRACTICAL",
question:"Record expense entry",
expected:{amount:500}
},
{
role:"ACCOUNTANT",layer:"PART_B",type:"PRACTICAL",
question:"Create GST entry",
expected:{gst:180}
},
{
role:"ACCOUNTANT",layer:"PART_B",type:"PRACTICAL",
question:"Create invoice",
expected:{amount:1500,gst:270,total:1770}
}

];

// ✅ UPLOAD FUNCTION FIXED
async function uploadQuestions() {
  for (let q of accountantQuestions) {
    await addDoc(collection(db, "questions"), q);
    console.log("Uploaded:", q.question || q.task);
  }
  console.log("🔥 DONE");
}

uploadQuestions();
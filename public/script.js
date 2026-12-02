// const questionInput = document.getElementById("question");
// const askBtn = document.getElementById("askBtn");
// const loading = document.getElementById("loading");
// const answer = document.getElementById("answer");
// askBtn.addEventListener("click", async () => {
//     const question = questionInput.value.trim();
//     if (!question) {
//         answer.textContent = "Please enter your question!";
//         return;
//     }
//     loading.textContent = "Please wait...";
//     answer.textContent = "";
//     try {
//         const response = await fetch("/api/ask", {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify({
//                 question: question
//             })
//         });
//             // const data = await response.json();
//          const text = await response.text();
//          console.log("Backend response:", text);

//          const data = JSON.parse(text);
//         if (!response.ok) {
//             throw new Error(data.error || "Something went wrong");
//         }
//         answer.textContent = data.answer;
//     } catch (error) {
//         answer.textContent = error.message;
//     } finally {
//         loading.textContent = "";
//     }
// });




const questionInput = document.getElementById("question");
const askBtn = document.getElementById("askBtn");
const loading = document.getElementById("loading");
const answer = document.getElementById("answer");

askBtn.addEventListener("click", async () => {
    const question = questionInput.value.trim();

    if (!question) {
        answer.textContent = "Please enter your question!";
        return;
    }

    loading.textContent = "Please wait...";
    answer.textContent = "";
    askBtn.disabled = true;

    try {
        const response = await fetch("/api/ask", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ question })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong!");
        }

        answer.textContent = data.answer;

    } catch (error) {
        answer.textContent = error.message;
    } finally {
        loading.textContent = "";
        askBtn.disabled = false;
    }
});
const nameInput = document.getElementById('student-name');

const scoreInput = document.getElementById('student-score');

const emptyBox = []

function displayScore() {
  const student = {
    name: nameInput.value,
    score: Number(scoreInput.value)
  }

  emptyBox.push(student);
  nameInput.value = '';
  scoreInput.value = '';
  getEachValue();
}

const firstStudent = document.querySelector('.first-student');

const student = document.querySelector('.student')

 
 
function getEachValue() {
  let accumulator = '';
  let passedAccumulator = '';
  let failedAccumulator='';
  let totalP = 0;
  let totalF=0

  emptyBox.forEach((looped,index) => {
    let htmlNameScore =
      `<div class ="first-student" >
     <img src="person_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg">
      <h1>${looped.name}</h1>
      <p>Original score:${looped.score}</p>
      <p>After bonus:${looped.score + 10} </p>

    </div>`
    accumulator += htmlNameScore;
    student.innerHTML = accumulator;

    if (looped.score > 40) {
      htmlNameScore =
        ` <div class="icon-name-score">
           <div class="icon-name">
            <img src="person_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg">
            <h1>${looped.name}</h1>
           </div>
           <h2>${looped.score + 10}</h2>
          </div>`

      passedAccumulator += htmlNameScore;
      const passed = document.querySelector('.holding');
      passed.innerHTML = passedAccumulator;

    }else {
       htmlNameScore =
        ` <div class="icon-name-score">
           <div class="icon-name">
            <img src="person_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg">
            <h1>${looped.name}</h1>
           </div>
           <h2>${looped.score + 10}</h2>
          </div>`

      failedAccumulator += htmlNameScore;
      const failed = document.querySelector('.holding-failed');
      failed.innerHTML = failedAccumulator;
    }
    
   if (looped.score > 40) {
    
    totalP++
    const totalPassed=document.querySelector('.total-passed');
    totalPassed.textContent=`total passed : ${totalP}`
    
   }else {
    totalF++
    const totalFailed=document.querySelector('.total-failed');
    totalFailed.textContent=`total failed : ${totalF}`
   }

    const totalStudent=document.querySelector('.total-student');
    totalStudent.textContent=totalF + totalP;
    document.querySelector('.last-totalP').textContent=totalP
    document.querySelector('.last-totalF').textContent=totalF
  })
    
  

 /* for (let i = 0; i < emptyBox.length; i++) {
    const looped = emptyBox[i]
    let htmlNameScore =
      `<div class ="first-student" >
     <img src="person_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg">
      <h1>${looped.name}</h1>
      <p>Original score:${looped.score}</p>
      <p>After bonus:${looped.score + 10} </p>

    </div>`
    accumulator += htmlNameScore;
    student.innerHTML = accumulator;

    if (looped.score > 40) {
      htmlNameScore =
        ` <div class="icon-name-score">
           <div class="icon-name">
            <img src="person_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg">
            <h1>${looped.name}</h1>
           </div>
           <h2>${looped.score + 10}</h2>
          </div>`

      passedAccumulator += htmlNameScore;
      const passed = document.querySelector('.holding');
      passed.innerHTML = passedAccumulator;

    }else {
       htmlNameScore =
        ` <div class="icon-name-score">
           <div class="icon-name">
            <img src="person_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg">
            <h1>${looped.name}</h1>
           </div>
           <h2>${looped.score + 10}</h2>
          </div>`

      failedAccumulator += htmlNameScore;
      const failed = document.querySelector('.holding-failed');
      failed.innerHTML = failedAccumulator;
    }
    
   if (looped.score > 40) {
    
    totalP++
    const totalPassed=document.querySelector('.total-passed');
    totalPassed.textContent=`total passed : ${totalP}`
    
   }else {
    totalF++
    const totalFailed=document.querySelector('.total-failed');
    totalFailed.textContent=`total failed : ${totalF}`
   }

    const totalStudent=document.querySelector('.total-student');
    totalStudent.textContent=totalF + totalP;
    document.querySelector('.last-totalP').textContent=totalP
    document.querySelector('.last-totalF').textContent=totalF
  }*/

} 

const deleteResultBtn=document.querySelector('.delete-result');

function deleteResult() {
  for(let i = 0; i < emptyBox.length; i++) {

    console.log(emptyBox.splice(0,1))
    
  }
  }



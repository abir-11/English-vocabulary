//synonyms create
const createElement=(arr)=>{
   const htmlElement=arr.map((el)=> `
    <span class="text-xl text-[#000000] p-2 bg-blue-50">${el}</span>`);
    return htmlElement.join(" ");
   
}

const loadLessons=()=>{
    const url=("https://openapi.programming-hero.com/api/levels/all");
    fetch(url)
    .then(res=>res.json())
    .then(json=>displayLesson(json.data))
};
//remove active
const removeActive=()=>{
    const lessonButton=document.querySelectorAll(".lesson");
    lessonButton.forEach(btn=>btn.classList.remove("active"))
}
//spinner
const spainner=(status)=>{
   if(status==true){
    document.getElementById('spinner').classList.remove("hidden");
     document.getElementById('word-container').classList.add("hidden");

   }
   else{
      document.getElementById('spinner').classList.add("hidden");
     document.getElementById('word-container').classList.remove("hidden");
   }
}

// word
const loadLevelWord=(id)=>{
   const url=`https://openapi.programming-hero.com/api/level/${id}`
   fetch(url)
   .then(res=>res.json())
   .then(json=>{
    
    const clickBtn=document.getElementById(`lesson-btn-${id}`);
    clickBtn.classList.add("active");
    displayWord(json.data)});
    removeActive();
    spainner(true)

};
//modal
const loadWordDetails=(id)=>{
    const url=`https://openapi.programming-hero.com/api/word/${id}`;
    fetch(url)
    .then((res)=>res.json())
    .then(json=>display(json.data))};
    const display=(word)=>{
const myModle=document.getElementById("details-container");
myModle.innerHTML=` <div class="space-y-5 bg-white p-10">
        <h1 class="text-4xl font-semibold text-[#000000] "><span>${word.word}</span class="font-bangla">(<i class="fa-solid fa-microphone-lines"></i>:${word.pronunciation})</h1>
      <div class="">
         <h3 class="font-semibold text-2xl text-[#000000] py-2">Meaning</h3>
       <p class="font-bangla font-medium text-2xl">${word.meaning}</p>
      </div>
      <div>
         <p  class="font-semibold text-2xl text-[#000000] py-2">Example</p>
       <p class="text-2xl text-[#000000]">
        ${word.sentence}
       </p>
      </div>
      <div>
        <h1 class="font-medium text-2xl text-[#000000] py-2">সমার্থক শব্দ গুলো</h1>
        <div class="gap-2">
           
         ${createElement(word.synonyms)}

        </div>
      </div>
    </div>`
    document.getElementById("my_modal_5").showModal();
}

//word-card
const displayWord=((words)=>{
  const wordContainer=document.getElementById('word-container');
  wordContainer.innerHTML='';

  if(words.length==0){
    wordContainer.innerHTML=` <div class="col-span-full text-center ">
        <img src="assets/alert-error.png" class="mx-auto"/>
        <p class=" font-bangla text-xs text-[#79716B] pt-3 ">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
        <h1 class="font-bangla font-medium text-4xl text-[#292524] pt-3 pb-10">নেক্সট Lesson এ যান</h1>

      </div>`
      spainner(false);
      return;
  }
  words.forEach((word)=>{
    const div=document.createElement('div');
    div.innerHTML=` <div class=" bg-white shadow-sm rounded-xl  h-[100%]">
        <h1 class=" font-bold text-3xl text-center pt-10">${word.word?word.word:"Word not found"}</h1>
        <p class="font-medium text-xl p-5 text-center">Meaning /pronounciton</p>
        <h1 class="font-bangla font-semibold text-3xl text-[#18181B] pt-8 pb-20 text-center">${word.meaning ?word.meaning:"meaning not found"} / ${word.pronounciton ?word.pronounciton:"pronounciton not found"}</h1>
        <div class="flex items-center justify-between w-11/12 mx-auto pb-2">
            <button onclick="loadWordDetails(${word.id})" class="bg-blue-100 p-2 rounded-sm"><i class="fa-solid fa-circle-info"></i></button>
            <button onclick="pronounceWord('${word.word}')" class="bg-blue-100 p-2 rounded-sm"><i class="fa-solid fa-volume-high"></i></button>
        </div>
    </div>
`
    wordContainer.appendChild(div);
    spainner(false);
     
  })
})
//speak
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}


// lesson
    const displayLesson=(lesson)=>{
        const levelContainer=document.getElementById("level-container");
        levelContainer.innerHTML="";
       lesson.forEach((lessons)=>{
        const div=document.createElement('div');
        div.innerHTML=`<button id="lesson-btn-${lessons.level_no}" onclick="loadLevelWord(${lessons.level_no})" class="btn btn-outline btn-primary lesson"><i class="fa-solid fa-book-open-reader"></i> Lesson-${lessons.level_no}</button>`
        levelContainer.appendChild(div);
    })
    
    }

loadLessons();
document.getElementById('search-btn').addEventListener('click',()=>{
    removeActive();
    const input=document.getElementById('input-btn');
    const searchValue=input.value.trim().toLowerCase();
    fetch("https://openapi.programming-hero.com/api/words/all")
    .then(res=>res.json())
    .then(json=>{const allwords=json.data;
        const filterWords=allwords.filter(word=>word.word.toLowerCase().includes(searchValue));
        displayWord(filterWords);

    })

})
var popularQuotes=[
    {
        quote:"“Be yourself; everyone else is already taken.”",
        author:"― Oscar Wilde"
    },
    {
        quote:"“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.”",
        author:"― Albert Einstein"
    },
    {
        quote:"“A room without books is like a body without a soul.”",
        author:"― Marcus Tullius Cicero"
    },
    {
        quote:"“You only live once, but if you do it right, once is enough.”",
        author:"― Mae West"
    },
    {
        quote:"“Be the change that you wish to see in the world.”",
        author:"― Mahatma Gandhi"
    },
    {
        quote:"“In three words I can sum up everything I've learned about life: it goes on.”",
        author:"― Robert Frost"
    }
]
var prevRandomIndex;
var currentRandomIndex;
function disblayQuotes(){
    randomIndex = Math. floor(Math.random()*popularQuotes.length)   
    while(currentRandomIndex === prevRandomIndex){
        currentRandomIndex = Math. floor(Math.random()*popularQuotes.length)
    }
    console.log(currentRandomIndex)
    prevRandomIndex = currentRandomIndex;
    document.getElementById("quote").innerHTML = popularQuotes[currentRandomIndex].quote;
    document.getElementById("author").innerHTML = popularQuotes[currentRandomIndex].author;
}

   
      import shuffle from 'https://esm.sh/lodash.shuffle';

      function card(cardName = "card-back") {
        return `https://cdn.jsdelivr.net/gh/shemayak/castle@refs/heads/main/_cards-svg/${cardName}.svg?${loadTime}`;
      }
      const OFC1 = document.querySelector("#OFC1"); // capital O is oponent Y for yours ,F for floor ,
      const OFC2 = document.querySelector("#OFC2"); // and C for card 
      const OFC3 = document.querySelector("#OFC3");
      const OFC4 = document.querySelector("#OFC4");
      const YFC1 = document.querySelector("#YFC1");
      const YFC2 = document.querySelector("#YFC2");
      const YFC3 = document.querySelector("#YFC3");
      const YFC4 = document.querySelector("#YFC4");
      const YHC1 = document.querySelector("#YHC1");
      const YHC2 = document.querySelector("#YHC2");
      const YHC3 = document.querySelector("#YHC3");
      const YHC4 = document.querySelector("#YHC4");
      const YC = document.querySelectorAll(".YHC, .YFC");
      const YFC = document.querySelectorAll(".YFC");
      let YHC = document.querySelectorAll(".YHC");
      const startG = document.querySelector("#startG");
      const allCards = document.querySelectorAll(".YHC, .YFC, .OFC, #discardPile");
      const discardPile = document.querySelector("#discardPile");
      const placeButton = document.querySelector("#placeButton");
      const pickUpPile = document.querySelector("#pickUpPile");
      const YHandC = document.querySelector("#YHandC");
      let deck = ["2H", "3H", "4H", "5H", "6H", "7H", "8H", "9H", "10H", "JH", "QH", "KH", "AH", "2S", "3S", "4S", "5S", "6S", "7S", "8S", "9S", "10S", "JS", "QS", "KS", "AS", "2C", "3C", "4C", "5C", "6C", "7C", "8C", "9C", "10C", "JC", "QC", "KC", "AC", "2D", "3D", "4D", "5D", "6D", "7D", "8D", "9D", "10D", "JD", "QD", "KD", "AD", /*"Joker1", "Joker2" needs to be put back*/ ];
      let discardDeck = [];
      let topCard; //the card thtas on top of the idscard pile
      //i just need 3 so the fisrt card can always be placed
      let loadTime = 0;
      allCards.forEach((e) => {
        e.addEventListener("error", () => {
          console.log("error");
          //  alert("error");
          /*
          loadTime = (loadTime + 1) % 10;
          if (loadTime !== 0) {
            e.src = `${e.src.split("?")[0]}?${loadTime}`;
          } else {
            location.reload();
            // alert("error");
          }*/
        })
      });
      let value = [ // the vlaues/ how good  of the cards the more vlaue lower index
        "Joker", "10", "7", "2", "A", "K", "Q", "J", "9", "8", "6", "5", "4", "3"
      ];
      deck = shuffle(deck); // mix deck 
      console.log(deck);
      let OHandCards = []; // oponents hand cards 
      let Obottoms = [];
      for (let i = 0; i < 8; i++) {
        OHandCards[i] = deck.shift(); // oponent picking from deck
      }
      //console.log(OHandCards);
      for (let i = 0; i < 4; i++) {
        Obottoms[i] = deck.shift(); // oponent picking from deck
      }
      // sort the openets cards 
      function sortOhand() {
        for (let checkingCard = 0; checkingCard < 8; checkingCard++) { // the card im seeeing should be placed b/f the target card
          for (let targetCard = 0; targetCard < checkingCard; targetCard++) { //the card. that im making sure isnt in a higher postion then checkingCard
            if (value.indexOf(OHandCards[checkingCard].slice(0, -1)) // divde by 4 and add r so every 4 iratTions checks4,5,6,7 card (0indexed)
              < value.indexOf(OHandCards[targetCard].slice(0, -1))) {
              OHandCards.unshift(OHandCards.splice(checkingCard, 1)[0]);
              checkingCard = 0;
              //console.log(OHandCards);
              break;
            }
          }
        }
      }
      sortOhand();
      let bestCard = [OHandCards.shift(), OHandCards.shift(),
        OHandCards.shift(), OHandCards.shift()
      ];
      OFC1.src = card(bestCard[0]); // placing for botoms 
      OFC2.src = card(bestCard[1]);
      OFC3.src = card(bestCard[2]);
      OFC4.src = card(bestCard[3]);
      let YHandCards = []; // your hand card 
      let Ybottoms = [];
      for (let i = 0; i < 8; i++) {
        YHandCards[i] = deck.shift();
      }
      for (let i = 0; i < 4; i++) {
        Ybottoms[i] = deck.shift(); // oponent picking from deck
      }
      let YfloorCards = [];

      function sortYhand(actualyShow = true) {
        for (let checkingCard = 0; checkingCard < YHandCards.length; checkingCard++) { // the card im seeeing should be placed b/f the target card
          for (let targetCard = 0; targetCard < checkingCard; targetCard++) { //the card. that im making sure isnt in a higher postion then checkingCard
            if (value.indexOf(YHandCards[checkingCard].slice(0, -1)) < value.indexOf(YHandCards[targetCard].slice(0, -1))) {
              YHandCards.unshift(YHandCards.splice(checkingCard, 1)[0]);
              checkingCard = 0;
              //  console.log(YHandCards);
              break;
            }
          }
        }
        if (actualyShow) {
          YHC.forEach((element, index) => {
            element.src = card(YHandCards[index]);
            //  alert(topCard.slice(0,1))
            //  element.style.filter = "brightness(45%)" ;
          })
        }
        //  YHC1.src = card(YHandCards[0]);
        //  YHC2.src = card(YHandCards[1]);
        //  YHC3.src = card(YHandCards[2]);
        //  YHC4.src = card(YHandCards[3]);
      }
      sortYhand(false);
      YFC1.src = card(YHandCards[0]); //these 8 lines overide what sortYhand bec this is 
      YFC2.src = card(YHandCards[1]); // is just for begging of game
      YFC3.src = card(YHandCards[2]);
      YFC4.src = card(YHandCards[3]);
      YHC1.src = card(YHandCards[4]);
      YHC2.src = card(YHandCards[5]);
      YHC3.src = card(YHandCards[6]);
      YHC4.src = card(YHandCards[7]);
      let cardToSwap = ""; // keeping track of the lsected card when picking the bottms
      let cardToSwapID = "";
      //   console.log(cardToSwapID);
      function swap(event) {
        // event.target.style.filter = "brightness(77%)";
        console.log(event.target.src);
        let selectedCard = event.target.src.slice(71, -6);
        if (cardToSwap === "") {
          // event.target.src = cardToSwap;
          event.target.style.filter = "brightness(70%)";
          cardToSwap = selectedCard;
          cardToSwapID = document.getElementById(event.target.id);
          startG.hidden = true;
        } else { //already chosen
          cardToSwapID.style.filter = "brightness(100%)";
          //console.log(cardToSwap);
          // console.log(selectedCard);
          cardToSwap = YHandCards.indexOf(cardToSwap);
          selectedCard = YHandCards.indexOf(selectedCard);
          [
            YHandCards[cardToSwap],
            YHandCards[selectedCard]
          ] = [
            YHandCards[selectedCard],
            YHandCards[cardToSwap]
          ];
          //console.log(cardToSwap);
          cardToSwap = "";
          startG.hidden = false;
        }
        //   console.log(cardToSwap);
        YFC1.src = card(YHandCards[0]);
        YFC2.src = card(YHandCards[1]);
        YFC3.src = card(YHandCards[2]);
        YFC4.src = card(YHandCards[3]);
        YHC1.src = card(YHandCards[4]);
        YHC2.src = card(YHandCards[5]);
        YHC3.src = card(YHandCards[6]);
        YHC4.src = card(YHandCards[7]);
        //console.log(YHandCards);
      }
      let PlaceableC = [true, true, true, true]; //which hand cards cant be placed 
      function disallowNonPlaceable() {
        //.  console.log("yep")
        if (discardDeck.length !== 0) { //no card placed yet on the discard pile
          topCard = value.indexOf(discardDeck[0].slice(0, -1));
        } else {
          topCard = 14; //the worst is 13 (listed from best to worst)
        }
        // console.log(topCard);
        YHC.forEach((element, index) => {
          let AnalyzingCard = value.indexOf(YHandCards[index].slice(0, -1));
          if (AnalyzingCard < 4) {
            AnalyzingCard = 0; // a joker,2,7,10 which can be place ontop of any card
          }
          let IsplacementAllowed;
          if (topCard >= AnalyzingCard) { // the card is placeable
            IsplacementAllowed = true;
          } else if ((topCard === value.indexOf("7"))) { //if its not seven and less then six 
            if (AnalyzingCard >= value.indexOf("6")) {
              IsplacementAllowed = true;
            } else { //    bec when a player places a seven the Oppenet maut place lower the. seven
              IsplacementAllowed = false;
            }
          } else if (topCard < 4) {
            IsplacementAllowed = true;
          } else {
            IsplacementAllowed = false;
          }
          if (IsplacementAllowed === false) {
            element.style.filter = "brightness(50%)";
            PlaceableC[index] = false;
          } else { // the card is placeable
            element.style.filter = "brightness(100%)";
            PlaceableC[index] = true;
          }
          // console.log(PlaceableC);
        });
      }
      disallowNonPlaceable();
      YC.forEach((clickedCard) => {
        clickedCard.addEventListener("click", swap);
      })
      // let start = false;
      startG.addEventListener("click", () => {
        YC.forEach((clickedCard) => { //disable swapping
          clickedCard.removeEventListener("click", swap);
        })
        startG.hidden = true;
        YfloorCards[0] = YHandCards.shift();
        YfloorCards[1] = YHandCards.shift();
        YfloorCards[2] = YHandCards.shift();
        YfloorCards[3] = YHandCards.shift();
        console.log(YHandCards);
        YFC1.src = card(YfloorCards[0]);
        YFC2.src = card(YfloorCards[1]);
        YFC3.src = card(YfloorCards[2]);
        YFC4.src = card(YfloorCards[3]);
        start();
      })
      let cardToPlace = "";
      let cardtoPlaceID;

      function place(event) {
        console.log(event.target.id);
        if (!PlaceableC[event.target.id.slice(3) - 1]) {
          return;
        }
        event = event.target;
        if (cardToPlace !== "") {
          cardtoPlaceID.style.filter = "brightness(100%)";
        }
        cardToPlace = event.src.slice(71, -6);
        cardtoPlaceID = document.getElementById(event.id);
        event.style.filter = "brightness(70%)";
        //console.log(cardToPlace);
        placeButton.hidden = false; //selcted a card so show a palce button 
      }

      function start() {
        sortYhand();
        YHC.forEach((clickedCard) => {
          clickedCard.addEventListener("click", place);
        })
        pickUpPile.hidden = false;
        placeButton.addEventListener("click", (e) => { //make clickable
          cardtoPlaceID.style.filter = "brightness(100%)"; //unselect the selcted hand
          discardDeck.unshift(cardToPlace);
          if (cardToPlace.includes("10")) {
            discardDeck.length = 0;
          }
          console.log(discardDeck);
          discardPile.src = card(cardToPlace);
          /* todo make sure to add this code 

               if( YHandCards.some((e) => { 
                  return  e.includes(cardToPlace.slice(0,-1)) && 
                 e !== cardToPlace;
                }) ){
                    
                                    alert("double");
                }
                    */
          if (YHandCards.length < 5) { //if he he didnt puck up the pile so has 4+ cards 
            YHandCards.push(deck.shift());
          } else {
            console.log(YHC.length);
            YHC[YHC.length - 1].remove();
            YHC = document.querySelectorAll(".YHC");
            console.log(YHC.length);
            //YHC[YHC.length].remove();  
          }
          YHandCards.splice(YHandCards.indexOf(cardToPlace), 1); // take of from hand the the selcted card
          //YHandCards.push(deck.shift());
          AI();
          sortYhand();
          cardToPlace = "";
          placeButton.hidden = true;
          disallowNonPlaceable();
        });
        pickUpPile.addEventListener("click", () => {
          console.log(YHandCards);
          if (discardDeck.length === 0) {
            return;
          }
          for (let i = YHandCards.length + 1; discardDeck.length !== 0; i++) {
            YHandCards.push(discardDeck[0]);
            let newHC = document.createElement("img"); //crate a new hand card
            newHC.className = "YHC";
            newHC.id = `YHC${i}`;
            newHC.setAttribute("src", card(discardDeck[0]));
            YHandC.append(newHC);
            console.log();
            discardDeck.shift(); //delelt the romvode element
          }
          YHC = document.querySelectorAll(".YHC");
          YHC.forEach((clickedCard) => {
            clickedCard.addEventListener("click", place);
          })
          AI();
          console.log(YHandCards);
          sortYhand();
         
          disallowNonPlaceable();
        });
      }

      function AI() { 
          let AICanPlace = false;
          //we want to find the worst card that i can place legaly
        console.log("ai logic now");
        console.log(OHandCards, "OHandCards");
    
        let worstOCard = OHandCards[0]; //N is a plceholder card its not a real card 
        if (discardDeck.length === 0) {
          topCard = 14;
        } else {
          topCard = value.indexOf(discardDeck[0].slice(0,-1));
        }
        console.log(topCard,"topCard");
        
        for (let i = 0; i < OHandCards.length; i++) { //anylize all the cards
          //if the anylizign card is wort then the currnet worst
          console.log(OHandCards[i],"ohandcards[i]");
          console.log(value.indexOf(OHandCards[i].slice(0, -1)),"value")
          if (value.indexOf(OHandCards[i].slice(0, -1)) >= value.indexOf(worstOCard.slice(0, -1))) {
            if (value.indexOf(worstOCard.slice(0, -1)) < 4) {//is a spechil card
            
              worstOCard = OHandCards[i]; //change the current card to worst
           AICanPlace = true;
            }
            if (value.indexOf(OHandCards[i].slice(0, -1)) <= topCard) {//check to see if placeable 
              worstOCard = OHandCards[i];
              AICanPlace = true;
            }
            if(topCard === value.indexOf("7")){
                if(value.indexOf(OHandCards[i].slice(0,-1)) >= value.indexOf("6")){//only make it the worst if it is lower then 7 so cna legaly be placed
                    
                    worstOCard = OHandCards[i];
                    console.warn("is 7");
                    AICanPlace = true;
                }
    
            }
          }
          console.log(i);
          console.log(worstOCard, "worstOCard");
        }

    if (value.indexOf(worstOCard.slice(0, -1)) > topCard) {//if no cards can be placed.
              console.log("non placeable");
            }
            if(!AICanPlace){
                
                console.warn("non placeable")
            }
        discardPile.src = card(worstOCard);
        discardDeck.unshift(worstOCard);
        console.log(discardPile, discardPile.src);
        OHandCards.splice(OHandCards.indexOf(worstOCard), 1);
        OHandCards.push(deck.shift());
      }

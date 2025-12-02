const gifts1 = ['car', 'doll#arm', 'ball', '#train']


function filterGifts(gifts){
    return gifts.filter(gift => !(gift.includes("#")))
}

console.log(filterGifts(gifts1));
// divisible by 3 not by 5
// divisible by 5 not by 3
// not divisible by both 5 and 3

num = 2

if(num%3 ==0 && num%5==0){

    console.log("divisible by  3 & 5")
}
else if(num%3==0 && num%5!=0){

        console.log("divisible by  3 not by 5")

}
else if(num%3!=0 && num%5==0){

        console.log("divisible by  5 not by 3")

}
else{
        console.log("not by both")

}


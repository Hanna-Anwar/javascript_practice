// write a program to calculate the bonus

// salary above or equal to 50k ->10%

// otherwise -> 5%

// get the salary and  calculate the bonus and print the total


salary = 40000

if (salary >= 50000){

    result = (salary * 10)/100

    total = result +salary
    
    console.log(total)
    
    
}


else if (salary >=30000){

    result = (salary * 7)/100

    total = result +salary
    
    console.log(total)


}

else{
    result = (salary * 5)/100

    total = result +salary
    
    console.log(total)
    
    

}
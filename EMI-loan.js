document.getElementById("btn").onclick = function() {
            
            let data1 = document.getElementById("txt1").value;
            let data2 = document.getElementById("txt2").value;
            let data3 = document.getElementById("txt3").value;

            console.log(data1, data2, data3);

            if(data1 == "" || data2 == "" ||data3 == "" )
            {
                document.querySelector('#message').innerHTML = 'All Values Required';
            }
            else{
                // console.log(isNaN(data1)); //true

                if(isNaN(data1) || isNaN(data2) ||isNaN(data3))
                {
                    document.querySelector('#message').innerHTML = 'Values must be a number';                   

                }
                else if(data1<=0 || data2<=0 || data3<=0)
                {
                    document.querySelector('#message').innerHTML = 'Values must be a positive number';
                }
                else{                    
                    //explicit typecasting

                    data1 = +data1;
                    data2 = +data2;
                    data3 = +data3;
                    
                    let monthlyRate = data2 / (12 * 100);
                    let roi = Math.pow(1 + monthlyRate, data3*12);

                    let EMI = (data1 *monthlyRate *roi /(roi - 1)).toFixed(2);
                    let Total_Amount = (EMI * 20* 12).toFixed(2);

                    
                    document.querySelector('#message').innerHTML = `
                    EMI Amount : &#8377;${EMI} <br/>
                    Total Aomount Paid : &#8377; ${Total_Amount}  <br/>
                    Final Amount:  &#8377; ${Total_Amount - data1}  <br/>
                    `;
                }
            }
            

        }


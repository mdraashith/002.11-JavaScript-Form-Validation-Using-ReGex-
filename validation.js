let submit=document.getElementById("btn");
submit.addEventListener("click",()=>{
    let ADRNUMBER=document.getElementById("AadharId");
    let aadharresult=document.getElementById("aadhar");
    let adharptn=/^[2-9]\d{3}\s\d{4}\s\d{4}$/;
    if(adharptn.test(ADRNUMBER.value))
    {
        aadharresult.innerText=`Aadhar Number Correct:${ADRNUMBER.value}`;
        ADRNUMBER.style.borderColor="green";
    }
    else
    {
        aadharresult.innerText=`Aadhar Number Wrong:${ADRNUMBER.value}`;
        ADRNUMBER.style.borderColor="red";
    }


    let PANNUMBER=document.getElementById("PanId");
    let Panresult=document.getElementById("pan");
    let panptn=/^[A-Z]{4}[0-9]{4}[A-Z]$/;
    if(panptn.test(PANNUMBER.value))
    {
        Panresult.innerText=`Pan Number Correct:${PANNUMBER.value}`;
        PANNUMBER.style.borderColor="green";
    }
    else
    {
        Panresult.innerText=`Pan Number Wrong:${PANNUMBER.value}`;
        PANNUMBER.style.borderColor="red";
    }
    
    let LICENCE=document.getElementById("LicenceId");
    let Licenceresult=document.getElementById("lics");
    let licenceptn=/^[A-Z]{2}[0-9]{2}\s\d{11}$/;
    if(licenceptn.test(LICENCE.value))
    {
        Licenceresult.innerText=`Licence Number Correct:${LICENCE.value}`;
        LICENCE.style.borderColor="green";
    }
    else
    {
        Licenceresult.innerText=`Licence Number Wrong:${LICENCE.value}`;
        LICENCE.style.borderColor="red";
    }

    let VEHICLE=document.getElementById("VehicleId");
    let Vehicleresult=document.getElementById("bike");
    let vehicleptn=/^[A-Z]{2}[1-9]{2}[A-Z]{1}[0-9]{4}$/;
    if(vehicleptn.test(VEHICLE.value))
    {
        Vehicleresult.innerText=`Vehile Number Correct:${VEHICLE.value}`;
        VEHICLE.style.borderColor="green";
    }
    else
    {
        Vehicleresult.innerText=`Vehile Number Wrong:${VEHICLE.value}`;
        VEHICLE.style.borderColor="red";
    }

})
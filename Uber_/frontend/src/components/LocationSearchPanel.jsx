import React from 'react'

const LocationSearchPanel = (props) => {

  console.log(props)
  const location = [
    "SHRI VRIJLAL DURLABHDAS VALIA JR COLLEGE OF COM., BORIVALI (WEST), MUMBAI.",
    "ACHARYA NAREDNRADEV VIDYAMANDIR & JR. COLLEGE, BORIVALI (W).",
    "ANUDATT VIDYALAYA & JUNIOR COLLEGE, MHADA VASAHAT, AKURLI ROAD, KANDIVALI (EAST).",
    "SIR J P JUNIOR COLLEGE MALAD (W)",
  ];


  return (
    <div>
    {
      location.map(function(elm,index){
        return (

          <div key={index} onClick={()=>{

            props.setVehiclePanel(true);
            props.setPanelOpen(false);


          }} className="flex  gap-4 border-2 p-3 border-gray-50 active:border-black rounded-xl items-center my-2 justify-start">
            <h2 className="bg-[#eee] h-8 flex items-center justify-center w-12 rounded-full">
              <i className="ri-map-pin-fill"></i>
            </h2>
            <h4 className="font-medium">
              {elm}
            </h4>
          </div>
        );
        
      })
    }
      
      
    </div>
  );
}

export default LocationSearchPanel

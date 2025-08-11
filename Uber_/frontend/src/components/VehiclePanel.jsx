import React from 'react'

const VehiclePanel=(props)=> {
  return (
    <div>
      <h5
        className="p-1 text-center w-[93%] absolute top-0 "
        onClick={() => {
          props.setVehiclePanel(false);
        }}
      >
        <i className="ri-arrow-down-wide-line text-3xl text-gray-200"></i>
      </h5>
      <h3 className="text-2xl font-semibold mb-5">Choose a Vehicle</h3>
      <div
        onClick={() => {
          props.setConfirmRidePanel(true);
        }}
        className="flex w-full p-3 active:border-black border-2 mb-2 rounded-xl items-center justify-between"
      >
        <img
          className="h-20"
          src="https://tse4.mm.bing.net/th?id=OIP.iwE3cgT35eYPOSj6nG2NjQHaEo&pid=Api&P=0&h=180"
          alt=""
        />

        <div className=" w-1/2">
          <h4 className="font-medium text-base">
            UberGo
            <span>
              <i className="ri-user-3-fill"></i>4
            </span>
          </h4>
          <h5 className="font-medium text-sm">2 min away</h5>
          <p className="font-normal text-xs text-gray-600">
            Affordable ,compact rides
          </p>
        </div>
        <h2 className="text-xl font-semibold">₹193.20</h2>
      </div>
      <div
        onClick={() => {
          props.setConfirmRidePanel(true);
        }}
        className="flex w-full p-3 active:border-black border-2 mb-2 rounded-xl items-center justify-between"
      >
        <img
          className="h-20"
          src="https://tse4.mm.bing.net/th?id=OIP.znY96OhfmQ9RecEw45FS_AHaE7&pid=Api&P=0&h=180"
          alt=""
        />
        <div className=" w-1/2">
          <h4 className="font-medium text-base">
            Moto
            <span>
              <i className="ri-user-3-fill"></i>1
            </span>
          </h4>
          <h5 className="font-medium text-sm">3 min away</h5>
          <p className="font-normal text-xs text-gray-600">
            Affordable motorcycle rides
          </p>
        </div>
        <h2 className="text-xl font-semibold">₹65.17</h2>
      </div>

      <div
        onClick={() => {
          props.setConfirmRidePanel(true);
        }}
        className="flex w-full p-3 active:border-black border-2 mb-2 rounded-xl items-center justify-between"
      >
        <img
          className="h-20"
          src="https://tse1.mm.bing.net/th?id=OIP.FI-WxVoHeNEmnuTtaW3wwwHaF7&pid=Api&P=0&h=180"
          alt=""
        />
        <div className=" w-1/2 ">
          <h4 className="font-medium text-base">
            Premier
            <span>
              <i className="ri-user-3-fill"></i>4
            </span>
          </h4>
          <h5 className="font-medium text-sm">4 min away</h5>
          <p className="font-normal text-xs text-gray-600">
            Comfortable sedans,top-quality drivers
          </p>
        </div>
        <h2 className="text-xl font-semibold">₹193.20</h2>
      </div>
      <div
        onClick={() => {
          props.setConfirmRidePanel(true);
        }}
        className="flex w-full p-3 active:border-black border-2 mb-2 rounded-xl items-center justify-between"
      >
        <img
          className="h-20"
          src="https://tse1.mm.bing.net/th?id=OIP.KWeFvWGG3qriaNus_3iw-AHaE8&pid=Api&P=0&h=180"
          alt=""
        />
        <div className=" w-1/2">
          <h4 className="font-medium text-base">
            UberAuto
            <span>
              <i className="ri-user-3-fill"></i>3
            </span>
          </h4>
          <h5 className="font-medium text-sm">2 min away</h5>
          <p className="font-normal text-xs text-gray-600">
            Comfortable sedans,top
          </p>
        </div>
        <h2 className="text-xl font-semibold">₹118.21</h2>
      </div>
    </div>
  );
}

export default VehiclePanel
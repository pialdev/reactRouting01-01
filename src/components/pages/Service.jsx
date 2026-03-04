import React from "react";
import { Container } from "../common/Container";
import { Image } from "../common/Image";
import ServiceOne from "/src/assets/service1.png"
import ServiceTwo from "/src/assets/service2.png"
import ServiceThree from "/src/assets/service3.png"

const Service = () => {
  return (
    <article className="py-25">
      <Container>
        <div className="text-center ">
        <h3 className="text-black text-[48px] font-extrabold font-openSans leading-16 pb-4">Our Services</h3>
        <p className="text-grayCus text-[18px] leading-8 font-paprika w-82 mx-auto pb-13">We have been providing great flooring solutions service.</p>
        </div>
        <div className="flex justify-between">
          <div className="bg-[#EBF7E9] shadow-2xl p-10  rounded-2xl">
          <div className="text-center ">
            <Image imgSrc={ServiceOne} className={"mx-auto pb-7"}/>
            <h3 className="text-[25px] font-semibold leading-9 font-openSans">MARKETING STRATEGY</h3>
            <p className="text-[18px] text-grayCus leading-7 font-paprika mx-auto w-64  py-5 ">Social Media has changed the way we interact & do business while creating</p>
            <button className="font-bold font-openSans text-[18px]">Read more</button>
          </div>
          
        </div>
        <div className="bg-[#D8EAFF] shadow-2xl p-10  rounded-2xl">
          <div className="text-center">
            <Image imgSrc={ServiceTwo} className={"mx-auto pb-7"}/>
            <h3 className="text-[30px] font-semibold leading-9 font-openSans">Social Marketing</h3>
            <p className=" py-5 text-[18px] text-grayCus leading-7 font-paprika mx-auto w-64">Social Media has changed the way we interact & do business while creating</p>
            <button className="font-bold font-openSans text-[18px]">Read more</button>
          </div>
          
        </div>
        <div className="bg-[#FBF1EC] shadow-2xl rounded-2xl p-10">
          <div className="text-center">
            <Image imgSrc={ServiceThree} className={"mx-auto pb-7"}/>
            <h3 className="text-[30px] font-semibold leading-9 font-openSans">Content Marketing</h3>
            <p className=" py-5 text-[18px] text-grayCus leading-7 font-paprika mx-auto w-64">Social Media has changed the way we interact & do business while creating</p>
            <button className="font-bold font-openSans text-[18px]">Read more</button>
          </div>
          
        </div>
        </div>
      </Container>
    </article>
  );
};

export default Service;

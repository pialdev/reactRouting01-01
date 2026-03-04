import React from "react";
import { Container } from "../common/Container";
import { Flex } from "../common/Flex";

export const About = () => {
  return (
    <article>
      <Container>
        <div className="py-25 bg-white">
          <Container>
            <div className="">
              <h3 className="text-black text-[48px] font-extrabold font-openSans text-center leading-12 pb-4">
                Our Services
              </h3>
              <p className="text-grayCus text-center text-[18px] leading-8 font-paprika w-160 mx-auto pb-8">
                Whether you are looking for a quick beach side gateway or a
                pampering day for yourself, we have hair treatments to meet your
                needs. All of our services are specially designed for
                restorative, recovery and relaxation.
              </p>
            </div>
            <Flex className={"justify-between"}>
              <div className="w-127">
                <Flex className={"justify-between"}>
                  <span className="text-[28px] font-openSans font-bold">
                    HAIR Cut
                  </span>
                  <span className="text-[28px] text-[#D6A033] font-openSans font-extrabold ">
                    $20
                  </span>
                </Flex>
                <p className="text-grayCus  text-[18px] leading-8 font-paprika pb-3 w-80 pt-4">
                  Aromatherapy is just another thing to look and feel younger,
                  more energetic and attractive in your body.
                </p>
              </div>
              <div className="w-127">
                <Flex className={"justify-between"}>
                  <span className="text-[28px] font-openSans font-bold">
                    HAIR EXTENTSIONS
                  </span>
                  <span className="text-[28px] text-[#D6A033] font-openSans font-extrabold ">
                    $230
                  </span>
                </Flex>
                <p className="text-grayCus  text-[18px] leading-8 font-paprika pb-3 w-80 pt-4">
                  The Namaste Massage is a deep, fluid, rhythmic massage that
                  use different part of the body at the same time.
                </p>
              </div>
            </Flex>
            <Flex className={"justify-between"}>
              <div className="w-127">
                <Flex className={"justify-between"}>
                  <span className="text-[28px] font-openSans font-bold">
                    HIGHLIGHTS
                  </span>
                  <span className="text-[28px] text-[#D6A033] font-openSans font-extrabold ">
                    $90
                  </span>
                </Flex>
                <p className="text-grayCus  text-[18px] leading-8 font-paprika pb-3 w-80 pt-4">
                  Aroma therapy is just another thing to look and feel younger,
                  more energetic and attractive in your body.
                </p>
              </div>
              <div className="w-127">
                <Flex className={"justify-between"}>
                  <span className="text-[28px] font-openSans font-bold">
                    HAIR COLOURING
                  </span>
                  <span className="text-[28px] text-[#D6A033] font-openSans font-extrabold ">
                    $40
                  </span>
                </Flex>
                <p className="text-grayCus  text-[18px] leading-8 font-paprika w-80 pb-3 pt-4">
               A wide array of facial modalities ranging from European to Thai and Japanese techniques that work.
                </p>
              </div>
            </Flex>
          </Container>
        </div>
      </Container>
    </article>
  );
};

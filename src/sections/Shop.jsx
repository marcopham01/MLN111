import { motion } from "framer-motion";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import React, { useLayoutEffect, useRef } from "react";
import styled from "styled-components";

import img1 from "../assets/Images/1.webp";
import img2 from "../assets/Images/2.webp";
import img3 from "../assets/Images/3.webp";
import img4 from "../assets/Images/4.webp";
import img5 from "../assets/Images/5.webp";
import img6 from "../assets/Images/6.webp";
import img7 from "../assets/Images/7.webp";
import img8 from "../assets/Images/8.webp";
import img9 from "../assets/Images/9.webp";
import img10 from "../assets/Images/10.webp";

const Section = styled(motion.section)`
  min-height: 100vh;
  height: auto;
  /* width: 80vw; */
  width: 100%;
  margin: 0 auto;
  overflow: hidden;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;

  position: relative;

  /* background-color: orange; */
`;

const TitleWrapper = styled.div`
  position: absolute;
  top: 1rem;
  left: 5%;
  z-index: 11;
  width: 100%;
`;

const TitleLine1 = styled.h1`
  font-size: ${(props) => props.theme.fontxxxl};
  font-family: "Kaushan Script";
  font-weight: 300;
  color: ${(props) => props.theme.text};
  text-shadow: 1px 1px 1px ${(props) => props.theme.body};
  margin: 0;
  @media (max-width: 64em) {
    font-size: ${(props) => props.theme.fontxxl};
  }
  @media (max-width: 48em) {
    font-size: ${(props) => props.theme.fontxl};
  }
`;

const TitleLine2 = styled.h1`
  font-size: ${(props) => props.theme.fontxxxl};
  font-family: "Kaushan Script";
  font-weight: 300;
  color: ${(props) => props.theme.text};
  text-shadow: 1px 1px 1px ${(props) => props.theme.body};
  margin: 0;
  margin-left: 4rem; // lệch phải
  @media (max-width: 64em) {
    font-size: ${(props) => props.theme.fontxxl};
    margin-left: 2rem;
  }
  @media (max-width: 48em) {
    font-size: ${(props) => props.theme.fontxl};
    margin-left: 1rem;
  }
`;

const Left = styled.div`
  width: 35%;
  background-color: ${(props) => props.theme.body};
  color: ${(props) => props.theme.text};

  min-height: 100vh;
  z-index: 10;

  position: fixed;
  left: 0;
  display: flex;
  justify-content: center;
  align-items: center;

  p {
    font-size: ${(props) => props.theme.fontlg};
    font-weight: 300;
    width: 80%;
    margin: 0 auto;
  }

  @media (max-width: 64em) {
    p {
      font-size: ${(props) => props.theme.fontmd};
    }
  }

  @media (max-width: 48em) {
    width: 40%;
    p {
      font-size: ${(props) => props.theme.fontsm};
    }
  }
  @media (max-width: 30em) {
    p {
      font-size: ${(props) => props.theme.fontxs};
    }
  }
`;
const Right = styled.div`
  /* width: 65%; */
  position: absolute;
  left: 35%;
  padding-left: 30%;
  background-color: ${(props) => props.theme.grey};
  min-height: 100vh;

  display: flex;
  justify-content: flex-start;
  align-items: center;
`;

const Item = styled(motion.div)`
  display: inline-block;
  width: 20rem;
  /* background-color: black; */
  margin-right: 6rem;
  img {
    width: 100%;
    height: auto;
    cursor: pointer;
  }

  h1 {
    font-weight: 500;
    text-align: center;
    cursor: pointer;
  }

  @media (max-width: 48em) {
    width: 15rem;
  }
`;
//data-scroll data-scroll-speed="-2" data-scroll-direction="horizontal"
const Product = ({ img, time = "", title = "", desc = "" }) => {
  return (
    <Item
      initial={{ filter: "grayscale(100%)" }}
      whileInView={{ filter: "grayscale(0%)" }}
      transition={{ duration: 0.5 }}
      viewport={{ once: false, amount: "all" }}
    >
      <img width="400" height="600" src={img} alt={title} />
      <div style={{ textAlign: "center", marginTop: "1rem" }}>
        <span style={{ fontSize: "1rem", fontWeight: 400, display: "block", opacity: 0.7 }}>
          {time}
        </span>
        <h1 style={{ fontSize: "1.4rem", fontWeight: 600, margin: "0.5rem 0" }}>{title}</h1>
        <p style={{ textAlign: "center", fontSize: "1.1rem", fontWeight: 400 }}>{desc}</p>
      </div>
    </Item>
  );
};

const Shop = () => {
  gsap.registerPlugin(ScrollTrigger);
  const ref = useRef(null);

  const Horizontalref = useRef(null);

  useLayoutEffect(() => {
    let element = ref.current;

    let scrollingElement = Horizontalref.current;

    let pinWrapWidth = scrollingElement.offsetWidth;
    let t1 = gsap.timeline();

    setTimeout(() => {
      t1.to(element, {
        scrollTrigger: {
          trigger: element,
          start: "top top",
          end: `${pinWrapWidth} bottom`,
          scroller: ".App", //locomotive-scroll
          scrub: 1,
          pin: true,
          // markers: true,
          // anticipatePin: 1,
        },
        height: `${scrollingElement.scrollWidth}px`,
        ease: "none",
      });

      t1.to(scrollingElement, {
        scrollTrigger: {
          trigger: scrollingElement,
          start: "top top",
          end: `${pinWrapWidth} bottom`,
          scroller: ".App", //locomotive-scroll
          scrub: 1,
          // markers: true,
        },
        x: -pinWrapWidth,

        ease: "none",
      });
      ScrollTrigger.refresh();
    }, 1000);
    ScrollTrigger.refresh();

    return () => {
      t1.kill();
      ScrollTrigger.kill();
    };
  }, []);

  return (
    <Section ref={ref} id="shop">
      <TitleWrapper data-scroll data-scroll-speed="-1">
        <TitleLine1>Từ khát vọng độc lập</TitleLine1>
        <TitleLine2>đến chiến thắng lịch sử</TitleLine2>
      </TitleWrapper>
      <Left>
        <p>
          Mùa Xuân 1975 không chỉ là cuộc tổng tiến công quân sự,
          mà còn là minh chứng cho sức mạnh của ý chí, niềm tin và khát vọng thống nhất dân tộc.
          <br /> <br />
          Mỗi chiến dịch, mỗi chiến thắng là một bước đi tất yếu trong quy luật của lịch sử — nơi chính nghĩa và lòng dân gặp nhau.
        </p>
      </Left>
      <Right data-scroll ref={Horizontalref}>
        <Product
          img={img3}
          time="08/01/1975"
          title="Chiến dịch Tây Nguyên mở màn"
          desc="Bắt đầu cuộc tổng tiến công mùa Xuân 1975. Tây Nguyên được chọn làm hướng chiến lược chủ yếu."
        />
        <Product
          img={img4}
          time="10/03/1975"
          title="Giải phóng Buôn Ma Thuột"
          desc="Đòn quyết định làm tan rã phòng tuyến của quân Sài Gòn ở Tây Nguyên, tạo hiệu ứng domino."
        />
        <Product
          img={img5}
          time="24–29/03/1975"
          title="Giải phóng Huế và Đà Nẵng"
          desc="Quân Giải phóng tiến công thần tốc, giải phóng hai thành phố lớn miền Trung, mở đường vào Nam."
        />  
        <Product
          img={img6}
          time="09/04–26/04/1975"
          title="Chiến dịch Hồ Chí Minh bắt đầu"
          desc="Tổng tiến công cuối cùng với 5 hướng chủ lực, mục tiêu giải phóng Sài Gòn – Gia Định."
        />
        <Product
          img={img7}
          time="26–29/04/1975"
          title="Tiến vào cửa ngõ Sài Gòn"
          desc="Quân ta áp sát nội đô, đánh chiếm các căn cứ trọng yếu như Tân Sơn Nhất, Biên Hòa, Long Thành..."
        />
        <Product
          img={img8}
          time="30/04/1975"
          title="Giải phóng Sài Gòn, thống nhất đất nước"
          desc="Xe tăng 390 húc đổ cổng Dinh Độc Lập lúc 10h45. Tổng thống Dương Văn Minh đầu hàng vô điều kiện."
        />
        <Product
          img={img9}
          time="01/05/1975"
          title="Toàn thắng và khởi đầu mới"
          desc="Miền Nam hoàn toàn giải phóng. Cả nước bước vào thời kỳ thống nhất, xây dựng chủ nghĩa xã hội."
        />
      </Right>
    </Section>
  );
};

export default Shop;

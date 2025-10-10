import React from "react";
import styled from "styled-components";

import img1 from "../assets/Images/HCMCampaign.png";
import img2 from "../assets/Images/VoNguyenGiap.jpg";
import img3 from "../assets/Images/BacHoKinhYeu.jpg";

const Section = styled.section`
  min-height: 100vh;
  width: 80vw;
  margin: 0 auto;

  position: relative;

  display: flex;
  @media (max-width: 48em) {
    width: 90vw;
  }

  @media (max-width: 30em) {
    width: 100vw;
  }
  /* justify-content: center;
  align-items: center; */
`;

const Left = styled.div`
  width: 50%;
  font-size: 1em; // nhỏ hơn, dễ đọc
  font-family: "Merriweather", serif; // hoặc "Lora", serif
  line-height: 1.8; // tăng khoảng cách dòng cho dễ nhìn
  font-weight: 400;
  color: #222; // màu tối nhẹ, dịu mắt
  position: relative;
  z-index: 5;
  margin-top: 15%;

  @media (max-width: 64em) {
    width: 80%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) !important;
    margin: 0 auto;
    padding: 2rem;
    font-weight: 400;
    backdrop-filter: blur(2px);
    background-color: ${(props) => `rgba(${props.theme.textRgba},0.4)`};
    border-radius: 20px;
    font-size: 0.95em;
  }
  @media (max-width: 48em) {
    font-size: 0.9em;
  }
  @media (max-width: 30em) {
    font-size: 0.85em;
    padding: 2rem;
    width: 70%;
  }
`;

const Right = styled.div`
  width: 50%;
  position: relative;
  /* min-height: 100vh; */

  img {
    width: 80%;
    height: auto;
    margin-top: 22%;
  }

  .small-img-1 {
    width: 40%;
    position: absolute;
    right: 95%;
    bottom: 10%;
    opacity: 0.7;
  }
  .small-img-2 {
    width: 40%;
    position: absolute;
    left: 80%;
    top: 10%;
  }
  @media (max-width: 64em) {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    img {
      width: 100%;
      height: 100vh;
      object-fit: cover;
    }

    .small-img-1 {
      width: 30%;
      height: auto;
      left: 5%;
      bottom: 10%;
    }
    .small-img-2 {
      width: 30%;
      height: auto;

      position: absolute;
      left: 60%;
      bottom: 20%;
    }
  }
`;

const Title = styled.h1`
  font-size: ${(props) => props.theme.fontBig};
  font-family: "Kaushan Script";
  font-weight: 300;
  /* text-transform: capitalize; */

  position: absolute;
  top: 1rem;
  left: 5%;
  z-index: 5;

  span {
    display: inline-block;
  }

  @media (max-width: 64em) {
    font-size: ${(props) => `calc(${props.theme.fontBig} - 5vw)`};
    top: 0;
    left: 0%;
  }
  @media (max-width: 48em) {
    font-size: ${(props) => props.theme.fontxxxl};
  }
`;

const About = () => {
  return (
    <Section id="fixed-target" className="about">
      <Title
        data-scroll
        data-scroll-speed="-2"
        data-scroll-direction="horizontal"
      >
        Bối cảnh lịch sử
      </Title>
      <Left data-scroll data-scroll-sticky data-scroll-target="#fixed-target">
        Sau Hiệp định Paris năm 1973, chiến tranh ở Việt Nam chưa thật sự chấm dứt. Quân đội Mỹ rút về nước, nhưng chính quyền Sài Gòn vẫn được Mỹ viện trợ mạnh về kinh tế và vũ khí. Ở miền Nam, tình hình chính trị rối ren, đời sống nhân dân khó khăn, lạm phát và thất nghiệp lan rộng. Chính quyền Sài Gòn mất dần kiểm soát ở nhiều vùng nông thôn.
        <br />
        <br />
        Trong khi đó, miền Bắc nhanh chóng khôi phục sau chiến tranh phá hoại, dốc toàn lực chi viện cho miền Nam. Hàng vạn tấn vũ khí, lương thực và lực lượng được đưa vào chiến trường thông qua đường Trường Sơn. Quân Giải phóng miền Nam củng cố lực lượng, mở nhiều chiến dịch lớn để mở rộng vùng giải phóng.
        <br />
        <br />
        Đầu năm 1975, tương quan lực lượng đã nghiêng hẳn về phía cách mạng. Sau thắng lợi tại Buôn Ma Thuột, quân ta mở chiến dịch Tây Nguyên, Huế – Đà Nẵng, rồi tiến đến chiến dịch Hồ Chí Minh lịch sử. Ngày 30/4/1975, quân Giải phóng tiến vào Dinh Độc Lập, kết thúc chiến tranh, giải phóng hoàn toàn miền Nam, thống nhất đất nước.
      </Left>

      <Right>
        <img width="400" height="600" src={img1} alt="About Us" />
        <img
          width="400"
          height="600"
          className="small-img-1"
          src={img2}
          alt="About Us"
          data-scroll
          data-scroll-speed="5"
        />
        <img
          width="400"
          height="600"
          className="small-img-2"
          src={img3}
          alt="About Us"
          data-scroll
          data-scroll-speed="-2"
        />
      </Right>
    </Section>
  );
};

export default About;

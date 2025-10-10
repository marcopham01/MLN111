import { motion } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import React, {  useLayoutEffect, useRef } from 'react';
import styled from 'styled-components';

import img1 from '../assets/Images/KeHoach.jpg';
import img2 from '../assets/Images/AnMung.jpg';
import img3 from '../assets/Images/HucCong.jpg';
import img4 from '../assets/Images/HienTai.jpg';

const Section = styled.section`
  min-height: 100vh;
  /* height: auto; */
  width: 100%;
  margin: 0 auto;
  /* height: 300vh; */

  display: flex;
  justify-content: center;
  align-items: center;

  position: relative;
  /* background-color: ${(props) => props.theme.text}; */
`;

const Overlay = styled.div`
  position: absolute;
  top: 0; // Sửa lại từ 50% thành 0
  left: 50%;
  transform: translateX(-50%); // Chỉ dịch ngang, không dịch dọc nữa
  width: 30vw;
  height: 90vh;
  box-shadow: 0 0 0 5vw ${(props) => props.theme.text};
  border: 3px solid black;
  z-index: 11;

  @media (max-width: 70em) {
  width: 40vw;

    height: 80vh;
  }

  @media (max-width: 64em) {
  width: 50vw;
  box-shadow: 0 0 0 60vw ${(props) => props.theme.text};

    height: 80vh;
  }
  @media (max-width: 48em) {
  width: 60vw;

    height: 80vh;
  }
  @media (max-width: 30em) {
  width: 80vw;

    height: 60vh;
  }
`;

const Container = styled.div`
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 25vw;
  height: auto;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  @media (max-width: 64em) {
    width: 30vw;
  }
  @media (max-width: 48em) {
    width: 40vw;
  }
  @media (max-width: 30em) {
    width: 60vw;
  }
`;

const Title = styled(motion.h1)`
  font-size: ${(props) => props.theme.fontxxxl};
  font-family: 'Kaushan Script';
  font-weight: 300;
  /* text-transform: capitalize; */
  color: ${(props) => props.theme.body};
  text-shadow: 1px 1px 1px ${(props) => props.theme.text};

  position: absolute;
  top: 0; // Sửa lại từ 2rem thành 0
  left: 0.5rem;
  z-index: 15;

  @media (max-width: 64em) {
    font-size: ${(props) => props.theme.fontxxl};


  }
  @media (max-width: 48em) {
    font-size: ${(props) => props.theme.fontxl};
  
  }
`;
const Text = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  width: 30vw;
  height: 90vh;
  font-size: ${(props) => props.theme.fontmd};
  font-weight: 400;
  line-height: 1.7;
  padding: 2.5rem 2rem 2.5rem 2.5rem;
  z-index: 11;
  background: rgba(255,255,255,0.85);
  border-left: 3px solid ${(props) => props.theme.text};
  border-radius: 0 8px 8px 0;
  overflow-y: auto;
  box-sizing: border-box;

  @media (max-width: 70em) {
    width: 40vw;
    height: 80vh;
  }
  @media (max-width: 64em) {
    width: 50vw;
    height: 80vh;
  }
  @media (max-width: 48em) {
    width: 60vw;
    height: 60vh;
  }
  @media (max-width: 30em) {
    width: 80vw;
    height: 50vh;
  }
`;

const Item = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin: 5rem 0;

  h2 {
    font-size: 1.3rem;
    font-weight: 600;
    margin: 1.2rem 0 0.5rem 0;
    text-align: center;
  }
  p {
    font-size: 1rem;
    font-weight: 400;
    text-align: center;
    margin: 0 0 1rem 0;
    color: #222;
    line-height: 1.6;
    max-width: 90%;
  }
  img {
    width: 100%;
    height: auto;
    z-index: 5;
  }
`;

const Photos = ({ img, title, desc }) => {
  return (
    <Item>
      <img width="400" height="600" src={img} alt={title} />
      <h2>{title}</h2>
      <p>{desc}</p>
    </Item>
  );
};

const NewArrival = () => {
   gsap.registerPlugin(ScrollTrigger);
  const ref = useRef(null);

  const ScrollingRef = useRef(null);


  useLayoutEffect(() => {
    let element = ref.current;

    let scrollingElement = ScrollingRef.current;
let t1= gsap.timeline();
    setTimeout(() => {
      let mainHeight = scrollingElement.scrollHeight;
      element.style.height = `calc(${mainHeight / 4}px)`;
      t1.to(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top top',
          end: 'bottom+=100% top-=100%',
          scroller: '.App', //locomotive-scroll
          scrub: 1,
          pin: true,
          // markers: true,
        },
        ease: 'none',
      });

      t1.fromTo(
        scrollingElement,
        {
          y: '0',
        },
        {
          y: '-100%',
          scrollTrigger: {
            // id: `section-${index + 1}`,
            trigger: scrollingElement,
            start: 'top top',
            end: 'bottom top',
            scroller: '.App',
            scrub: 1,
            // markers: true,
          },
        },
      );

      ScrollTrigger.refresh();
    }, 1000);
    ScrollTrigger.refresh();

    return () => {
      t1.kill();
      ScrollTrigger.kill();
    };
  }, []);

  return (
    <Section  ref={ref} id="fixed-target" className="new-arrival">
      <Overlay />

      <Title
        data-scroll data-scroll-speed="-2" data-scroll-direction="horizontal"
      >
        Triết học Marx
      </Title>

      <Container ref={ScrollingRef}>
        <Photos
          img={img1}
          title="Mối quan hệ giữa lý luận và thực tiễn"
          desc="Chiến thắng 30/4 là minh chứng sinh động cho việc vận dụng sáng tạo lý luận Mác – Lênin vào thực tiễn cách mạng Việt Nam — khi tư tưởng độc lập, tự chủ được cụ thể hóa bằng hành động giải phóng dân tộc."
        />
        <Photos
          img={img2}
          title="Ý thức xã hội phản ánh tồn tại xã hội"
          desc="Trong gian khổ chiến tranh, ý thức đoàn kết và khát vọng thống nhất đất nước đã trở thành sức mạnh tinh thần, phản ánh hiện thực xã hội Việt Nam trong thời kỳ đấu tranh giành độc lập."
        />
        <Photos
          img={img3}
          title="Quy luật phát triển – Cái mới tất yếu thắng cái cũ"
          desc="Thắng lợi của cách mạng Việt Nam thể hiện quy luật triết học: khi cái cũ (chế độ thực dân, tay sai) không còn phù hợp, cái mới – độc lập, tự do – sẽ vươn lên thay thế."
        />
        <Photos
          img={img4}
          title="Ý nghĩa hiện đại của triết học Mác – Lênin"
          desc="Giá trị triết học của chiến thắng 30/4 vẫn soi sáng hôm nay: kết hợp lý luận với hành động, phát triển tư duy phản biện và năng lực vận dụng triết học vào đời sống."
        />
      </Container>

      <Text data-scroll data-scroll-speed="-4">
        Chiến thắng 30/4/1975 không chỉ là dấu mốc lịch sử của dân tộc, mà còn là minh chứng sống động cho giá trị triết học Mác – Lênin trong mối quan hệ giữa lý luận và thực tiễn.
        Thông qua việc vận dụng sáng tạo chủ nghĩa Mác – Lênin vào điều kiện cụ thể của Việt Nam, cách mạng đã chứng minh rằng thực tiễn là tiêu chuẩn của chân lý – con đường độc lập, tự chủ, tất yếu dẫn đến thắng lợi.
        <br />
        <br />
        Thắng lợi ấy cũng thể hiện quy luật phát triển tất yếu của xã hội: khi cái cũ lỗi thời, cái mới – tiến bộ và chính nghĩa – sẽ vươn lên.
        <br />
        <br />
        Ngày nay, tinh thần triết học của chiến thắng 30/4 vẫn còn nguyên giá trị, thôi thúc thế hệ trẻ kết hợp lý luận với hành động, xây dựng và bảo vệ Tổ quốc bằng tư duy sáng tạo và niềm tin khoa học.
      </Text>
    </Section>
  );
};

export default NewArrival;

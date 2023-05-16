<Swiper
        navigation={true}
        loop={true}
        modules={[Navigation]}
        className="mySwiper"
        height={700}
      >
        {carousalData.map((el, i) => {
          return (
            <SwiperSlide key={i}>
              <img src={el.img} alt="" className="object-cover" />
            </SwiperSlide>
          );
        })}
      </Swiper>
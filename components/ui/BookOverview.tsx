import React from 'react'

const BookOverview = ({
  title, 
  uthor, 
  genre, 
  rating, 
  total_copies, 
  available_copies, 
  description, 
  color, 
  cover 
}: Book) => {
  return (
    <section className='book-overview'>
      <div className='flex flex-1 flex-col gap-5'>
        <h1>A Long Book Title</h1>

        <div className='book-info'>
          <p>
            By <span className="font=semibold text-light-200">{author}</span>
          </p>

          <p>
            category : {" "}
            <span className="font=semibold text-light-200">{author}</span>
          </p>

          <div className='flex flex-row gap-1'>
            <Image src="/icons/star.svg" alt="star" width={22} height={22} />
            <p>{rating}</p>
          </div>

          <div className='book-copies'>
            <p>
              Total Books : <span>{total_copies}</span>
            </p>
            <p>
              Total Books : <span>{available_copies}</span>
            </p>
          </div>

          <p className='book-description'>{description}</p>
          
          <button className='book-overview_btn'>
            <Image src="/icons/book.svg" alt="arrow-right" width={22} height={22} />
            <p className='font-bebas-neue text-xl text-dark-100'> Borrow </p>

          </button>
        </div>

        <div className='relative flex flex-1 justify-center'>
          <div className='relative'>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookOverview
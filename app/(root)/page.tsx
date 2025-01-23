
import BookList from "@/components/ui/BookList";
import { sampleBooks } from "@/constants";
import BookOverview from "@/components/ui/BookOverview";

const Home = () => (
    <>
        <BookOverview {...sampleBooks[0]}/>

        <BookList 
            title="Latest Books"
            books={sampleBooks}
            containerClassName="mt-28"
        />
    </>;
);
export default Home;
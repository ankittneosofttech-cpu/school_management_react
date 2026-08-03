
import { FiSearch } from "react-icons/fi";
import { CgChevronDown } from "react-icons/cg"
import "./searchBar.css";

function SearchBar({
    value,
    onChange,
    placeholder = "Search...",
}) {
    return (
        <div className="main-container">
            <div className="filter-container">
                <h4> Add filter</h4>
                <CgChevronDown className="search-icon" />
            </div>
        <div className="search-container">
              
            <FiSearch className="search-icon" />

            <input
                type="text"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="search-input"
            />
        </div>
        </div>
    );
}

export default SearchBar;
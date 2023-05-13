 {/* {menuItems.map((item, index) => (
          <div
            key={index}
            className="relative group"
            onMouseEnter={() => handleMenuEnter(index)}
            onMouseLeave={handleMenuLeave}
          >
            <button className="px-4 py-2 text-gray-800 font-semibold text-sm hover:border-black hover:border-b-2">
              {item}
            </button>
            {activeMenu === index && (
              <div className="absolute transition-all duration-300 left-0 mt-0 py-2 bg-black border border-white shadow-lg rounded">
                <div className="flex gap-10">
                  <div>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 1
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 2
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                  </div>
                  <div>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 1
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 2
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                  </div>
                  <div>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 1
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 2
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                    <Link
                      className="block px-4 py-2 font-semibold text-xs text-white hover:bg-white hover:text-black"
                      to="/"
                    >
                      Submenu Option 3
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))} */}


        <form className="relative border border-black pr-12  md:pr-14 bg-white overflow-hidden shadow-lg rounded-full w-full">
              <div className="flex items-center py-0.5">
                <div className="flex gap-2 items-center">
                <select
                  className="bg-white ml-1 text-gray-700 border-gray-200 text-sm rounded focus:ring-white focus:bg-white focus:border-black leading-tight"
                  // onChange={(e) => setCatID(e.target.value)}
                  // className="ml-1 px-1 border-r border-black cursor-pointer focus:border-none"
                >
                  <option value="Abdullah" className="rounded">Abdullah</option>
                  <option value="Sahil">Sahil</option>
                  <option value="Numaan">Numaan</option>
                  <option value="Umar">Umar</option>
                </select>
                <p className="text-3xl font-extralight mb-1">|</p>
                <input
                  type="search"
                  // onChange={(e) => setSearchText(e.target.value)}
                  className="form-input w-[240px] xl:w-[730px] appearance-none transition ease-in-out border text-input text-sm font-sans rounded-md min-h-10 h-10 duration-200 bg-white focus:ring-0 outline-none border-none focus:outline-none placeholder-gray-500 placeholder-opacity-75"
                  placeholder="Search for products..."
                />
                </div>
              </div>
              <button
                // onClick={handleSearch}
                aria-label="Search"
                type="submit"
                className="outline-none text-xl bg-black text-white absolute top-0 right-0 end-0 w-12 md:w-14 h-full flex items-center justify-center transition duration-200 ease-in-out hover:text-heading focus:outline-none"
              >
                <BiSearch />
              </button>
            </form>
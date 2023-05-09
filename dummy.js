<div className="flex flex-wrap gap-10 justify-center list-none font-sans text-gray-700 font-semibold py-2 text-[13px]">
        <li className="cursor-pointer">Sofas</li>
        <li className="cursor-pointer">Living</li>
        <li className="cursor-pointer">Bedroom</li>
        <li className="cursor-pointer">Dining & Kitchen</li>
        <li className="cursor-pointer">Storage</li>
        <li className="cursor-pointer">Study & Office</li>
        <li className="cursor-pointer">Kids Room</li>
        <li className="cursor-pointer">Mattresses</li>
        <li className="cursor-pointer">Decor</li>
        <li className="cursor-pointer">Lamp & Lighting</li>
        <li className="cursor-pointer">Furninshing</li>
        <li className="cursor-pointer">Outdoor</li>
        <li className="cursor-pointer">Sale</li>
        <Dropdown
          menu={{
            items,
          }}
        >
          <Link onClick={(e) => e.preventDefault()}>
            <Space>
              Hover me
              <DownOutlined />
            </Space>
          </Link>
        </Dropdown>
      </div>



      const items = [
    {
      key: "1",
      label: (
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://www.antgroup.com"
        >
          1st menu item
        </a>
      ),
    },
    {
      key: "2",
      label: (
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://www.aliyun.com"
        >
          2nd menu item (disabled)
        </a>
      ),
      icon: <SmileOutlined />,
      disabled: true,
    },
    {
      key: "3",
      label: (
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://www.luohanacademy.com"
        >
          3rd menu item (disabled)
        </a>
      ),
      disabled: true,
    },
    {
      key: "4",
      danger: true,
      label: "a danger item",
    },
  ];
import Link from "next/link";
import { FiHome } from "react-icons/fi";
import Button from "@/src/components/ui/Button";

export default function HomeButton() {
    return (
        <Link href="/" target="_blank">
            <Button
                variant="outline"
                size="sm"
                leftIcon={<FiHome />}
                className="
            gap-2
          rounded-full
          border-primary-200
          text-primary-600
          hover:bg-primary-50
          dark:border-gray-700
          dark:text-primary-300
          dark:hover:bg-gray-800
        "
            >
                صفحه اصلی
            </Button>
        </Link>
    );
}
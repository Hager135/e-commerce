import { FaTrashAlt, FaCartPlus, FaCheck, FaArrowLeft } from "react-icons/fa"
import Link from 'next/link'
import AddButton from "../AddButton.tsx/AddButton";

export default function WishlistTable({ products, onRemove, disabled }: any) {
    return (
        <div className="bg-white rounded-[16px] border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-gray-50 border-b border-gray-100 text-[12px] uppercase text-gray-400 font-bold tracking-wider">
                        <th className="p-5 pl-8">Product</th>
                        <th className="p-5">Price</th>
                        <th className="p-5">Status</th>
                        <th className="p-5 text-right pr-8">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                    {products.map((product: any) => (
                        <tr key={product._id} className="group hover:bg-gray-50/50 transition-colors">
                            <td className="p-5 pl-8">
                                <div className="flex items-center gap-4">
                                    <div className="w-20 h-20 rounded-lg border border-gray-100 flex items-center justify-center p-2 bg-white shrink-0">
                                        <img src={product.imageCover} className="max-w-full max-h-full object-contain" alt={product.title} />
                                    </div>
                                    <div className="flex flex-col">
                                        <h3 className="text-[16px] font-bold text-[#111827] line-clamp-1">{product.title}</h3>
                                        <span className="text-[11px] text-[#16A34A] font-bold uppercase">{product.category.name}</span>
                                    </div>
                                </div>
                            </td>

                            <td className="p-5">
                                <span className="text-[18px] font-black text-[#111827]">{product.price} EGP</span>
                            </td>

                            <td className="p-5">
                                <div className="flex items-center gap-1.5 text-[#16A34A] bg-[#F0FDF4] px-3 py-1 rounded-full w-fit border border-[#DCFCE7]">
                                    <FaCheck size={10} />
                                    <span className="text-[12px] font-bold">In Stock</span>
                                </div>
                            </td>

                            <td className="p-5 text-right pr-8">
                                <div className="flex items-center justify-end gap-3">
                                    <AddButton id={product.id} classes="bg-[#0AAD0A] text-white px-5 py-2.5 rounded-xl font-bold text-[14px] flex items-center gap-2 hover:bg-[#089608] shadow-sm active:scale-95 transition-all" 
                                    word={<><FaCartPlus size={16}/> Add to Cart</>}
                                    />

                                    <button 
                                        onClick={() => onRemove(product._id)}
                                        disabled={disabled}
                                        className="w-10 h-10 flex items-center justify-center text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-full border border-gray-100 transition-all"
                                    >
                                        <FaTrashAlt size={16}/>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
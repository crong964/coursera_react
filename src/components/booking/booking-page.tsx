import { useFormik } from "formik"
import { useState } from "react";
import * as Yup from 'yup';
import FormControl, { FormErrorMessage } from "../ui/form-controll";
import { toast } from "react-toastify";
export default function BooKingPage() {
    const [loading, setLoading] = useState(false)
    const [ok, setOk] = useState(false)
    const formik = useFormik({
        initialValues: {
            res_time: "",
            name: "",
            email: "",
            numberphone: "",
            occasion: "Other",
            Guests: 1
        },
        validationSchema: Yup.object({
            res_time: Yup.string().required('Required'),
            name: Yup.string().required('Required'),
            email: Yup.string().email('Invalid email address').required('Required'),
            Guests: Yup.number().min(1).max(10, 'Must be 10 or less').required("Required"),
            occasion: Yup.string().required('Required'),
            numberphone: Yup.string().required('Required'),
        }),
        onSubmit: (va) => {
            if (loading) {
                return
            }
            toast.info("Woking", { autoClose: 2990 })
            setLoading(true)

            setTimeout(() => {
                setLoading(false)
                setOk(true)
                toast.success("Your reservation is successfull", { autoClose: 3000 })
            }, 3000);
        },

    })
    return (
        <>
            <section className="">
                <img className="w-full object-center h-150" src="/restaurant.jpg" alt="" />
            </section>
            <>
                {!ok ?
                    <section className="my-12 max-w-pc mx-auto">
                        <h2 className="text-center text-3xl font-bold">Reservations Form</h2>
                        <form
                            onSubmit={formik.handleSubmit}
                            className="max-w-2xl mx-auto space-y-3 mt-5" action="">
                            <p>Please fill the form below properly</p>
                            <div className="pb-4">
                                <FormControl error={formik.errors.res_time != undefined}>
                                    <div className="w-full flex items-center">
                                        <label className="basis-1/2 shrink grow" htmlFor="">Choose date</label>
                                        <select name="res_time" value={formik.values.res_time} onChange={formik.handleChange} className="basis-1/2 shrink grow" id="res-time">
                                            <option>17:00</option>
                                            <option>18:00</option>
                                            <option>19:00</option>
                                            <option>20:00</option>
                                            <option>21:00</option>
                                            <option>22:00</option>
                                        </select>
                                    </div>
                                    <FormErrorMessage message={formik.errors.res_time || ""} />
                                </FormControl>
                            </div>
                            <div className="pb-4">
                                <FormControl error={formik.errors.occasion != undefined}>
                                    <div className="w-full flex items-center">
                                        <label className="basis-1/2 shrink grow" htmlFor="occasion">Occasion</label>
                                        <select name="occasion"
                                            onChange={formik.handleChange}
                                            value={formik.values.occasion}
                                            className="basis-1/2 shrink grow" id="occasion">
                                            <option>Birthday</option>
                                            <option>Anniversary</option>
                                            <option>Other</option>
                                        </select>
                                    </div>
                                    <FormErrorMessage message={formik.errors.occasion || ""} />
                                </FormControl>
                            </div>
                            <div className="pb-4">
                                <FormControl error={formik.errors.name != undefined}>
                                    <div className="w-full flex items-center">
                                        <label className="basis-1/2 shrink grow" htmlFor="">Name</label>
                                        <input name="name" onChange={formik.handleChange} value={formik.values.name}
                                            className="basis-1/2 border px-1 py-2  shrink grow" type="text" />
                                    </div>
                                    <FormErrorMessage message={formik.errors.name || ""} />
                                </FormControl>

                            </div>
                            <div className="pb-4">
                                <FormControl error={formik.errors.Guests != undefined}>
                                    <div className="w-full flex  items-center">
                                        <label className="basis-1/2 shrink grow" htmlFor="">Number of Guests :</label>
                                        <input min={1} name="Guests"
                                            value={formik.values.Guests}
                                            onChange={formik.handleChange} max={10}
                                            className="basis-1/2  border px-1 py-2 shrink grow" type="number" />
                                    </div>
                                    <FormErrorMessage message={formik.errors.Guests || ""} />
                                </FormControl>

                            </div>
                            <div className="pb-4">
                                <FormControl error={formik.errors.email != undefined}>
                                    <div className="w-full flex  items-center">
                                        <label className="basis-1/2 shrink grow" htmlFor="">Email :</label>
                                        <input value={formik.values.email} name="email" onChange={formik.handleChange} className="basis-1/2  border px-1 py-2 shrink grow" type="email" />
                                    </div>
                                    <FormErrorMessage message={formik.errors.email || ""} />
                                </FormControl>

                            </div>
                            <div className="pb-4">
                                <FormControl error={formik.errors.numberphone != undefined}>
                                    <div className="w-full flex  items-center">
                                        <label className="basis-1/2 shrink grow" htmlFor="">NumberPhone :</label>
                                        <input onChange={formik.handleChange}
                                            value={formik.values.numberphone} name="numberphone" className="basis-1/2 border px-1 py-2  shrink grow" type="text" />
                                    </div>
                                    <FormErrorMessage message={formik.errors.numberphone || ""} />
                                </FormControl>

                            </div>
                            <button type="submit" disabled={loading}
                                className="bg-second text-black text-lg font-bold px-4 py-2 rounded-sm cursor-pointer hover:bg-amber-400">
                                {loading ? "loading...." : "Make Your reservation"}
                            </button>
                        </form>
                    </section> :
                    <section className="my-12 max-w-pc mx-auto">
                        <div className="my-10">
                            <h2 className="text-center text-3xl font-bold">Successfull</h2>
                        </div>

                        <div className="max-w-2xl mx-auto space-y-3 mt-5">
                            <div className="pb-4">
                                <div className="w-full flex items-center">
                                    <label className="basis-1/2 shrink grow" htmlFor="">Choosed date</label>
                                    <p className="basis-1/2 shrink grow">
                                        {formik.values.res_time}
                                    </p>
                                </div>
                            </div>
                            <div className="pb-4">
                                <div className="w-full flex items-center">
                                    <label className="basis-1/2 shrink grow" htmlFor="occasion">Occasion</label>
                                    <p
                                        className="basis-1/2 shrink grow" id="occasion">
                                        {formik.values.occasion}
                                    </p>
                                </div>
                            </div>
                            <div className="pb-4">
                                <div className="w-full flex items-center">
                                    <label className="basis-1/2 shrink grow" htmlFor="">Name</label>
                                    <p className="basis-1/2 shrink grow">{formik.values.name}</p>
                                </div>
                            </div>
                            <div className="pb-4">
                                <div className="w-full flex  items-center">
                                    <label className="basis-1/2 shrink grow" htmlFor="">Number of Guests :</label>
                                    <p className="basis-1/2 shrink grow">{formik.values.Guests}</p>
                                </div>
                            </div>
                            <div className="pb-4">
                                <div className="w-full flex  items-center">
                                    <label className="basis-1/2 shrink grow" htmlFor="">Email :</label>
                                    <p className="basis-1/2 shrink grow">{formik.values.email}</p>
                                </div>

                            </div>
                            <div className="pb-4">
                                <div className="w-full flex  items-center">
                                    <label className="basis-1/2 shrink grow" htmlFor="">NumberPhone :</label>
                                    <p className="basis-1/2 px-1 py-2  shrink grow">{formik.values.numberphone}</p>
                                </div>

                            </div>
                        </div>
                    </section>
                }
            </>
        </>
    )
}
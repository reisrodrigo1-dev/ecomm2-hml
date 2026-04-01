"use server";
import { addressTypeId } from "@/constants/address-data";
import { api } from "@/lib/api";
import type { TRegisterAddressValidation } from "@/lib/validation/register-address-validation";
import serviceSession from "@/services/service-session";

const fetchAddresses = async ({ CustomerId }: { CustomerId: string }) =>
	(await api.get<Address[]>(`/Student/Address?CustomerId=${CustomerId}`, {
		auth: "session",
		cacheable: "no-cache",
	})) ?? [];

const getAddress = async (): Promise<ApiResponse<Address[] | []>> => {
	const session = await serviceSession();
	if (!session)
		return {
			message: "Faça login.",
			data: null,
			ok: false,
		};

	return await fetchAddresses({ ...session.user });
};

const getAddressId = async () => {
	const session = await serviceSession();
	if (!session) return null;

	const res = await fetchAddresses({ ...session.user });

	if (!res.ok) return res;

	const addressId = res.data.find(
		(item) => item.StudentAddressId,
	)?.StudentAddressId;

	return { ...res, data: addressId ?? null };
};

const getAddressDetails = async (postalCode: string) =>
	await api.get<AddressDetailsResponse>(
		`/StudentAddresses/SearchCEP/${postalCode}`,
		{ auth: "session" },
	);

const registerNewAddress = async (
	data: TRegisterAddressValidation,
): Promise<ApiResponse<AddressRegisterRequest>> => {
	const session = await serviceSession();

	if (!session)
		return {
			data: null,
			message: "Faça login primeiro.",
			ok: false,
		};

	const fullName = data.name.split(" ");

	const FirstName = fullName[0];
	// Gambiarra monstruosa pra pegar o ultimo nome sem colocar mais campos
	const LastName = (fullName.length > 1 && fullName.at(-1)) || "";

	return await api.post<AddressRegisterRequest>("/StudentAddresses", {
		body: {
			Active: true,
			AddressLine1: data.street,
			AddressTypeId: addressTypeId.BILLING,
			CityId: data.city,
			CustomerId: session.user.CustomerId,
			District: data.district,
			MainAddress: data.isMainAddress,
			Number: data.number,
			PostalCode: data.postalCode,
			StudentId: session.user.StudentId,
			FirstName,
			LastName,
		},
		auth: "session",
	});
};

export { getAddress, getAddressDetails, getAddressId, registerNewAddress };

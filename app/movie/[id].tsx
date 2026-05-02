import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { router, useLocalSearchParams } from 'expo-router'
import { fetchMovieDetails } from '@/services/api'
import useFetch from '@/services/useFetch'
import { icons } from '@/assets/constants/icons'

interface MovieInfoProps {
  label: string;
  value?: string | number | null;
}
const MovieInfo = ({ label, value }: MovieInfoProps) => {
  return (
    <View className='flex-col items-start justify-center mt-5'>
      <Text className='text-light-200 text-sm font-normal'>{label}</Text>
      <Text className='text-light-100 text-sm font-bold'>{value || 'N/A'}</Text>
    </View>
  )
}

const MovieDetails = () => {
  const { id } = useLocalSearchParams();
  const { data, loading, error, refetch, reset } = useFetch(() => fetchMovieDetails(id as string))

  return (
    <View className='bg-primary flex-1'>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <View className='relative'>
          <Image source={{ uri: `https://image.tmdb.org/t/p/w500/${data?.poster_path}` }} resizeMode='stretch' className='w-full h-[550px]' />
        </View>
        <View className='flex-col items-start justify-center mt-5 px-5'>
          <Text className='text-white text-2\xl font-bold'>{data?.title}</Text>
          <View className='flex-row  items-center gap-x-1 mt-2'>
            <Text className='text-light-200 text-sm'>{data?.release_date?.split('-')[0]}</Text>
            <Text className='text-light-200 text-sm'>{data?.runtime}m</Text>

          </View>
          <View className="flex-row items-center bg-dark-100 px-2 py-1 rounded-md gap-x-1 mt-2">
            <Image source={icons.star} className="size-4" />

            <Text className="text-white font-bold text-sm">
              {Math.round(data?.vote_average ?? 0)}/10
            </Text>

            <Text className="text-light-200 text-sm">
              ({data?.vote_count} votes)
            </Text>
          </View>
          <MovieInfo label="Overview" value={data?.overview} />
          <MovieInfo label="Genres" value={data?.genres?.map((genre: any) => genre.name).join(' - ') || "N/A"} />
          <MovieInfo label="Tagline" value={data?.tagline} />
            <View className="flex flex-row justify-between w-1/2">
            <MovieInfo
              label="Budget"
              value={`$${(data?.budget ?? 0) / 1_000_000} million`}
            />
            <MovieInfo
              label="Revenue"
              value={`$${Math.round(
                (data?.revenue ?? 0) / 1_000_000
              )} million`}
            />
          </View>
          <MovieInfo
            label="Production Companies"
            value={
              data?.production_companies?.map((c: any) => c.name).join(" • ") ||
              "N/A"
            }
          />
        </View>
      </ScrollView>
            <TouchableOpacity
        className="absolute bottom-9 left-0 right-0 mx-5 bg-accent rounded-lg py-3.5 flex flex-row items-center justify-center z-50"
        onPress={router.back}
      >
        <Image
          source={icons.arrow}
          className="size-5 mr-1 mt-0.5 rotate-180"
          tintColor="#fff"
        />
        <Text className="text-white font-semibold text-base">Go Back</Text>
      </TouchableOpacity>
    </View>
  )
}

export default MovieDetails

const styles = StyleSheet.create({})